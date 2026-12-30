import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      nombre,
      email,
      asunto = 'Nuevo mensaje de contacto',
      mensaje,
      language = 'es',
    } = body;

    if (!nombre || !email || !mensaje) {
      return NextResponse.json(
        {
          success: false,
          message:
            language === 'en'
              ? 'Please complete all required fields.'
              : 'Por favor completa todos los campos obligatorios.',
        },
        { status: 400 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const isEnglish = language === 'en';

    // Plantilla para el administrador
    const adminHTML = `
      <!DOCTYPE html>
      <html lang="es">
        <body style="margin:0;padding:32px 16px;background-color:#F7F4EE;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#111815;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #DDD7C9;">
            <tr>
              <td style="height:5px;background-color:#E8533F;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:28px 36px 22px;border-bottom:1px solid #DDD7C9;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:700;color:#111815;">
                      DevLuma<span style="color:#E8533F;">.</span>
                    </td>
                    <td style="text-align:right;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#5E6660;">
                      Contacto Web
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 36px;">
                <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#E8533F;">
                  Nuevo Mensaje
                </p>
                <h1 style="margin:0 0 24px;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:400;line-height:1.2;color:#111815;">
                  ${asunto}
                </h1>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:24px;">
                  <tr>
                    <td style="padding:12px 0;border-top:1px solid #DDD7C9;border-bottom:1px solid #DDD7C9;width:120px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#5E6660;">
                      Nombre
                    </td>
                    <td style="padding:12px 0;border-top:1px solid #DDD7C9;border-bottom:1px solid #DDD7C9;font-size:14px;color:#111815;font-weight:600;">
                      ${nombre}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0;border-bottom:1px solid #DDD7C9;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#5E6660;">
                      Correo
                    </td>
                    <td style="padding:12px 0;border-bottom:1px solid #DDD7C9;font-size:14px;">
                      <a href="mailto:${email}" style="color:#E8533F;text-decoration:none;font-weight:600;">${email}</a>
                    </td>
                  </tr>
                </table>

                <div style="background-color:#EFEAE0;border-left:3px solid #111815;padding:18px 20px;">
                  <p style="margin:0 0 6px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:#5E6660;">
                    Mensaje
                  </p>
                  <p style="margin:0;font-size:14px;line-height:1.65;color:#111815;white-space:pre-line;">${mensaje}</p>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 36px;background-color:#111815;color:#DCE5DD;font-size:11px;">
                Notificación automática · DevLuma (hello@devluma.com.mx)
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    // Plantilla de confirmación al usuario
    const userHTML = `
      <!DOCTYPE html>
      <html lang="${isEnglish ? 'en' : 'es'}">
        <body style="margin:0;padding:32px 16px;background-color:#F7F4EE;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#111815;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #DDD7C9;">
            <tr>
              <td style="height:5px;background-color:#F4B400;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:28px 36px 22px;border-bottom:1px solid #DDD7C9;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:700;color:#111815;">
                      DevLuma<span style="color:#E8533F;">.</span>
                    </td>
                    <td style="text-align:right;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#5E6660;">
                      ${isEnglish ? 'Confirmation' : 'Confirmación'}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:36px;">
                <p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#E8533F;">
                  ${isEnglish ? 'Message Received' : 'Mensaje Recibido'}
                </p>
                <h1 style="margin:0 0 16px;font-family:Georgia,'Times New Roman',serif;font-size:30px;font-weight:400;line-height:1.15;color:#111815;">
                  ${isEnglish ? `Thanks for reaching out, ${nombre}.` : `Gracias por escribirnos, ${nombre}.`}
                </h1>
                <p style="margin:0 0 24px;font-size:15px;line-height:1.65;color:#5E6660;">
                  ${
                    isEnglish
                      ? 'We have received your message and our team will get back to you shortly.'
                      : 'Recibimos tu mensaje correctamente. Nuestro equipo se pondrá en contacto contigo en breve.'
                  }
                </p>

                <div style="background-color:#EFEAE0;border-left:3px solid #E8533F;padding:16px 20px;">
                  <p style="margin:0 0 6px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:#5E6660;">
                    ${isEnglish ? 'Your message' : 'Tu mensaje'}
                  </p>
                  <p style="margin:0;font-size:14px;line-height:1.6;color:#111815;white-space:pre-line;">${mensaje}</p>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 36px;background-color:#111815;color:#DCE5DD;font-size:12px;line-height:1.6;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td>
                      <strong style="color:#FFFFFF;font-family:Georgia,'Times New Roman',serif;font-size:15px;">DevLuma<span style="color:#E8533F;">.</span></strong><br />
                      <a href="mailto:hello@devluma.com.mx" style="color:#F4B400;text-decoration:none;">hello@devluma.com.mx</a>
                    </td>
                    <td style="text-align:right;vertical-align:bottom;font-size:11px;color:#9CA39E;">
                      55 5273 1980<br />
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

    // 1. Notificación al administrador
    const adminEmail = process.env.ADMIN_EMAIL;
    if (adminEmail) {
      await resend.emails.send({
        from: 'DevLuma <hello@devluma.com.mx>',
        to: adminEmail,
        replyTo: email,
        subject: `[Contacto] ${asunto} — ${nombre}`,
        html: adminHTML,
      });
    }

    // 2. Confirmación al usuario
    await resend.emails.send({
      from: 'DevLuma <hello@devluma.com.mx>',
      to: email,
      subject: isEnglish
        ? 'We received your message — DevLuma'
        : 'Recibimos tu mensaje — DevLuma',
      html: userHTML,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error al enviar correo de contacto:', error);
    return NextResponse.json(
      { success: false, message: 'No se pudo enviar el mensaje.' },
      { status: 500 }
    );
  }
}