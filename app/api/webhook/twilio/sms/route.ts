import {NextRequest, NextResponse} from 'next/server';

// import twilio from 'twilio';
import {processIncomingMessage} from '@/lib/server-only/chat/incoming/process-incoming-message';

export const POST = async (request: NextRequest) => {
  try {
    const formData = await request.formData();
    const body = Object.fromEntries(formData);

    const userPhoneNumber = (body.From as string) || '';
    const messageText = (body.Body as string) || '';
    const messageTimestamp = Math.floor(Date.now() / 1000);

    await processIncomingMessage(
      userPhoneNumber,
      messageText,
      messageTimestamp,
      'sms',
    );

    // Create the TwiML response
    // const twiml = new twilio.twiml.MessagingResponse();
    // res.setHeader('Content-Type', 'text/xml');
    // return res.status(200).send(twiml.toString());

    return NextResponse.json(
      {success: true, message: 'Messages processed successfully'},
      {status: 200},
    );
  } catch (error) {
    return NextResponse.json(
      {error: 'Error interno del servidor'},
      {status: 500},
    );
  }
};
