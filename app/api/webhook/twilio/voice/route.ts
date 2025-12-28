import {NextRequest, NextResponse} from 'next/server';

import twilio from 'twilio';

export async function POST(req: NextRequest) {
  const callerId = process.env.NEXT_PRIVATE_TWILIO_PHONE_NUMBER;
  try {
    const formData = await req.formData();
    const toNumber = formData.get('To') as string;
    const VoiceResponse = twilio.twiml.VoiceResponse;
    const response = new VoiceResponse();
    if (toNumber) {
      const dial = response.dial({callerId});
      dial.client(callerId);
      dial.number(toNumber);
    } else {
      return new NextResponse('No number to call', {status: 400});
    }
    return new NextResponse(response.toString(), {
      headers: {'Content-Type': 'text/xml'},
    });
  } catch (error) {
    console.error('Error handling Twilio call:', error);
    return new NextResponse('Error handling call', {status: 500});
  }
}
