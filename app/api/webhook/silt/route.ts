import {NextRequest, NextResponse} from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Procesar el webhook recibido
    console.log('Estado del webhook recibido:', body);

    // Ejemplo de manejo de un estado específico
    if (body.status === 'SUCCESS') {
      // Realiza acciones específicas según el estado
      console.log(`Usuario verificado con éxito: ${body.customer_user_id}`);
    }

    return NextResponse.redirect(
      `https://signup.getsilt.com/?company_app_id=${body.company_app_id}`,
    );
  } catch (error) {
    console.error('Error procesando el webhook:', error);
    // Enviar un error 500 en caso de fallo
    return NextResponse.json(
      {message: 'Error procesando el webhook'},
      {status: 500},
    );
  }
}
