import { NextResponse } from 'next/server';

const OCTANO_BASE_URL = 'https://pagos.octanopayments.com/api/v1';

interface OctanoItem {
  title: string;
  amount: number;
  quantity: number;
  id: string;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      nombreTarjeta,
      numeroTarjeta,
      fechaTarjeta,
      cvv,
      monto,
      currency = 'MXN',
      nombre,
      apellidos,
      email,
      direccion,
      poblacion,
      region,
      codigoPostal,
      telefono,
      empresa,
      redirectUrl,
      items,
    } = body;

    const octanoUser = process.env.OCTANO_USER;
    const octanoPassword = process.env.OCTANO_PASSWORD;

    if (!octanoUser || !octanoPassword) {
      return NextResponse.json(
        {
          success: false,
          message: 'Credenciales de Octano no configuradas en el servidor.',
        },
        { status: 500 }
      );
    }

    // Limpieza y parseo de tarjeta
    const cleanCardNumber = String(numeroTarjeta || '').replace(/\D/g, '');
    const cleanCvv = String(cvv || '').replace(/\D/g, '');
    const [rawMonth = '', rawYear = ''] = String(fechaTarjeta || '').split('/');
    const expirationMonth = rawMonth.trim().padStart(2, '0');
    const expirationYear =
      rawYear.trim().length === 2 ? `20${rawYear.trim()}` : rawYear.trim();

    if (
      !cleanCardNumber ||
      !expirationMonth ||
      !expirationYear ||
      !cleanCvv ||
      !monto
    ) {
      return NextResponse.json(
        {
          success: false,
          message: 'Datos de pago incompletos o inválidos.',
        },
        { status: 400 }
      );
    }

    // IP del cliente para validación antifraude
    const forwardedFor = request.headers.get('x-forwarded-for');
    const customerIp = forwardedFor
      ? forwardedFor.split(',')[0].trim()
      : '127.0.0.1';

    // Código ISO 4217 numérico dinámico
    const currencyCode = currency === 'USD' ? '840' : '484';
    const reference = `DL-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // ---------------------------------------------------------
    // PASO 1: Autenticación en Octano (/signin)
    // ---------------------------------------------------------
    const signinRes = await fetch(`${OCTANO_BASE_URL}/signin`, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        email: octanoUser,
        password: octanoPassword,
      }),
    });

    const signinData = await signinRes.json();

    if (!signinRes.ok || !signinData?.authToken) {
      console.error('Octano /signin error:', signinData);
      return NextResponse.json(
        {
          success: false,
          message: 'No fue posible autenticarse con la pasarela de pago.',
        },
        { status: 502 }
      );
    }

    const authToken: string = signinData.authToken;

    // ---------------------------------------------------------
    // PASO 2: Tokenización de tarjeta (/card/tokenizer)
    // ---------------------------------------------------------
    const tokenizerRes = await fetch(`${OCTANO_BASE_URL}/card/tokenizer`, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        cardData: {
          cardNumber: cleanCardNumber,
          cardholderName: nombreTarjeta || `${nombre || ''} ${apellidos || ''}`.trim(),
          expirationYear,
          expirationMonth,
        },
      }),
    });

    const tokenizerData = await tokenizerRes.json();

    if (!tokenizerRes.ok || !tokenizerData?.cardNumberToken) {
      console.error('Octano /card/tokenizer error:', tokenizerData);
      return NextResponse.json(
        {
          success: false,
          message:
            tokenizerData?.message ||
            'No se pudo validar la información de la tarjeta.',
        },
        { status: 400 }
      );
    }

    const cardNumberToken: string = tokenizerData.cardNumberToken;

    // ---------------------------------------------------------
    // PASO 3: Ejecución de la venta (/sale)
    // ---------------------------------------------------------
    const salePayload: Record<string, any> = {
      amount: Number(Number(monto).toFixed(2)),
      currency: currencyCode,
      reference,
      customerInformation: {
        firstName: nombre || 'Cliente',
        lastName: apellidos || 'DevLuma',
        middleName: '',
        email: email || 'hello@devluma.com.mx',
        phone1: telefono || '5552731980',
        address1: direccion || 'Ciudad de México',
        address2: '',
        city: poblacion || 'CDMX',
        state: region || 'CDMX',
        postalCode: codigoPostal || '11850',
        country: 'MX',
        company: empresa || '',
        ip: customerIp,
      },
      cardData: {
        cardNumberToken,
        cvv: cleanCvv,
      },
    };

    if (redirectUrl) {
      salePayload.redirectUrl = redirectUrl;
    }

    if (Array.isArray(items) && items.length > 0) {
      salePayload.items = items.map((item: any): OctanoItem => ({
        title: String(item.title || item.nombre || 'Servicio DevLuma'),
        amount: Number(Number(item.amount ?? item.precio ?? 0).toFixed(2)),
        quantity: Math.max(1, Number(item.quantity ?? item.cantidad ?? 1)),
        id: String(item.id || item.sku || 'DL-ITEM'),
      }));
    }

    const saleRes = await fetch(`${OCTANO_BASE_URL}/sale`, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify(salePayload),
    });

    const saleData = await saleRes.json();
    const status = String(saleData?.status || '').toUpperCase();
    const redirectTo = saleData?.redirectTo || null;
    const transactionId =
      saleData?.transactionId || saleData?.orderId || saleData?.reference || reference;

    // Caso 3DS / redirección requerida por el banco
    if (redirectTo) {
      return NextResponse.json({
        success: false,
        needsRedirect: true,
        redirectUrl: redirectTo,
        status: status || 'PENDING',
        transactionId,
        reference: saleData?.reference || reference,
        message: 'Se requiere autenticación adicional con tu banco.',
      });
    }

    // Pago aprobado
    if (saleRes.ok && status === 'APPROVED') {
      return NextResponse.json({
        success: true,
        needsRedirect: false,
        redirectUrl: null,
        status,
        transactionId,
        orderId: saleData?.orderId || null,
        reference: saleData?.reference || reference,
        authorizationNumber: saleData?.authorizationNumber || null,
        message: 'Pago aprobado correctamente.',
      });
    }

    // Pago declinado o error
    console.error('Octano /sale declined:', saleData);
    return NextResponse.json(
      {
        success: false,
        needsRedirect: false,
        redirectUrl: null,
        status: status || 'DECLINED',
        transactionId,
        reference: saleData?.reference || reference,
        responseCode: saleData?.responseCode || null,
        message:
          saleData?.message ||
          'El pago fue declinado. Verifica tus datos o intenta con otra tarjeta.',
      },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error al procesar pago con Octano:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Error interno al procesar el pago.',
      },
      { status: 500 }
    );
  }
}