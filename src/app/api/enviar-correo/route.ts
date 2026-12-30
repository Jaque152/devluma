import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      to,
      orderData,
      language = 'es',
      currency = 'MXN',
      exchangeRate = 1,
    } = body;

    const formatCurrency = (amount: number) => {
      const isUsd = currency === 'USD';
      const finalAmount =
        isUsd && exchangeRate > 1 ? amount / exchangeRate : amount;

      return (
        new Intl.NumberFormat(isUsd ? 'en-US' : 'es-MX', {
          style: 'currency',
          currency: isUsd ? 'USD' : 'MXN',
          minimumFractionDigits: 2,
        }).format(finalAmount) + ` ${currency}`
      );
    };

    const resend = new Resend(process.env.RESEND_API_KEY);
    const isEnglish = language === 'en';

    const productosHTML = orderData.productos
      .map(
        (p: any, index: number) => `
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #DDD7C9;color:#111815;font-size:14px;line-height:1.5;">
            <span style="color:#E8533F;font-family:'Courier New',monospace;font-size:11px;font-weight:700;margin-right:8px;">
              ${String(index + 1).padStart(2, '0')}
            </span>
            <strong>${p.nombre}</strong>
            ${p.sku ? `<span style="color:#5E6660;font-size:12px;"> · SKU: ${p.sku}</span>` : ''}
            <span style="color:#5E6660;font-size:13px;"> × ${p.cantidad}</span>
          </td>
          <td style="padding:14px 0;border-bottom:1px solid #DDD7C9;text-align:right;color:#111815;font-size:14px;font-weight:600;white-space:nowrap;">
            ${formatCurrency(p.precio * p.cantidad)}
          </td>
        </tr>
      `
      )
      .join('');

    const buildEmailHTML = (isAdminCopy = false) => `
      <!DOCTYPE html>
      <html lang="${isEnglish ? 'en' : 'es'}">
        <body style="margin:0;padding:32px 16px;background-color:#F7F4EE;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#111815;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #DDD7C9;">
            <!-- Franja superior solar -->
            <tr>
              <td style="height:5px;background-color:#F4B400;font-size:0;line-height:0;">&nbsp;</td>
            </tr>

            <!-- Header editorial -->
            <tr>
              <td style="padding:28px 36px 24px;border-bottom:1px solid #DDD7C9;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:700;letter-spacing:-0.02em;color:#111815;">
                      DevLuma<span style="color:#E8533F;">.</span>
                    </td>
                    <td style="text-align:right;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#5E6660;">
                      ${
                        isAdminCopy
                          ? isEnglish
                            ? 'Admin Order Copy'
                            : 'Copia de Pedido'
                          : isEnglish
                          ? 'Order Receipt'
                          : 'Comprobante'
                      }
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Encabezado principal -->
            <tr>
              <td style="padding:36px 36px 16px;">
                <p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#E8533F;">
                  ${isEnglish ? 'Payment Approved' : 'Pago Confirmado'}
                </p>
                <h1 style="margin:0 0 16px;font-family:Georgia,'Times New Roman',serif;font-size:32px;line-height:1.15;font-weight:400;color:#111815;">
                  ${
                    isAdminCopy
                      ? isEnglish
                        ? 'New order received.'
                        : 'Nuevo pedido recibido.'
                      : isEnglish
                      ? 'Thank you for your purchase.'
                      : 'Gracias por tu compra.'
                  }
                </h1>
                <p style="margin:0;font-size:15px;line-height:1.65;color:#5E6660;">
                  ${
                    isAdminCopy
                      ? isEnglish
                        ? `Customer <strong style="color:#111815;">${orderData.nombre}</strong> (${to}) completed an order.`
                        : `El cliente <strong style="color:#111815;">${orderData.nombre}</strong> (${to}) completó un pedido.`
                      : isEnglish
                      ? `Hello <strong style="color:#111815;">${orderData.nombre}</strong>, your order has been processed successfully.`
                      : `Hola <strong style="color:#111815;">${orderData.nombre}</strong>, tu pedido fue procesado correctamente.`
                  }
                </p>
              </td>
            </tr>

            <!-- Tabla de productos -->
            <tr>
              <td style="padding:20px 36px 8px;">
                <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#111815;border-bottom:2px solid #111815;padding-bottom:8px;">
                  ${isEnglish ? 'Order Summary' : 'Resumen del Pedido'}
                </p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                  ${productosHTML}
                </table>
              </td>
            </tr>

            <!-- Bloque de totales -->
            <tr>
              <td style="padding:24px 36px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#111815;color:#F7F4EE;padding:24px;">
                  <tr>
                    <td style="padding:0 24px 10px;padding-top:20px;font-size:13px;color:#DCE5DD;">
                      ${isEnglish ? 'Subtotal' : 'Subtotal'}
                    </td>
                    <td style="padding:0 24px 10px;padding-top:20px;text-align:right;font-size:13px;color:#FFFFFF;">
                      ${formatCurrency(orderData.subtotal)}
                    </td>
                  </tr>
                  ${
                    orderData.descuento > 0
                      ? `
                  <tr>
                    <td style="padding:0 24px 10px;font-size:13px;color:#DCE5DD;">
                      ${isEnglish ? 'Discount' : 'Descuento'}
                      ${orderData.cupon ? ` (${orderData.cupon})` : ''}
                    </td>
                    <td style="padding:0 24px 10px;text-align:right;font-size:13px;color:#E8533F;font-weight:600;">
                      -${formatCurrency(orderData.descuento)}
                    </td>
                  </tr>`
                      : ''
                  }
                  <tr>
                    <td style="padding:0 24px 14px;font-size:13px;color:#DCE5DD;border-bottom:1px solid #2D3833;">
                      ${isEnglish ? 'Tax (IVA)' : 'Impuestos (IVA)'}
                    </td>
                    <td style="padding:0 24px 14px;text-align:right;font-size:13px;color:#FFFFFF;border-bottom:1px solid #2D3833;">
                      ${formatCurrency(orderData.impuesto)}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:16px 24px 20px;font-family:Georgia,'Times New Roman',serif;font-size:18px;color:#FFFFFF;">
                      ${isEnglish ? 'Total Paid' : 'Total Pagado'}
                    </td>
                    <td style="padding:16px 24px 20px;text-align:right;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:700;color:#F4B400;">
                      ${formatCurrency(orderData.total)}
                    </td>
                  </tr>
                </table>

                <!-- Referencia de transacción -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:20px;background-color:#EFEAE0;border-left:3px solid #E8533F;">
                  <tr>
                    <td style="padding:14px 18px;font-size:12px;color:#5E6660;line-height:1.5;">
                      <strong style="color:#111815;text-transform:uppercase;letter-spacing:0.08em;font-size:10px;display:block;margin-bottom:2px;">
                        ${isEnglish ? 'Transaction ID' : 'Folio de Transacción'}
                      </strong>
                      <span style="font-family:'Courier New',monospace;font-size:13px;color:#111815;">
                        ${orderData.transactionId}
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:24px 36px;background-color:#111815;color:#DCE5DD;font-size:12px;line-height:1.6;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td>
                      <strong style="color:#FFFFFF;font-family:Georgia,'Times New Roman',serif;font-size:15px;">DevLuma<span style="color:#E8533F;">.</span></strong><br />
                      <a href="mailto:hello@devluma.com.mx" style="color:#F4B400;text-decoration:none;">hello@devluma.com.mx</a>
                    </td>
                    <td style="text-align:right;vertical-align:bottom;font-size:11px;color:#9CA39E;">
                      © 2026 DevLuma<br />
                      devluma.com.mx
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    // 1. Envío al cliente
    await resend.emails.send({
      from: 'DevLuma <hello@devluma.com.mx>',
      to,
      subject: isEnglish
        ? 'Purchase Confirmed! — DevLuma'
        : '¡Compra confirmada! — DevLuma',
      html: buildEmailHTML(false),
    });

    // 2. Copia al administrador (si está configurado)
    const adminEmail = process.env.ADMIN_EMAIL;
    if (adminEmail) {
      await resend.emails.send({
        from: 'DevLuma <hello@devluma.com.mx>',
        to: adminEmail,
        subject: isEnglish
          ? `New Order #${orderData.transactionId} — DevLuma`
          : `Nuevo Pedido #${orderData.transactionId} — DevLuma`,
        html: buildEmailHTML(true),
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error al enviar correo de compra:', error);
    return NextResponse.json(
      { success: false, message: 'No se pudo enviar el correo.' },
      { status: 500 }
    );
  }
}