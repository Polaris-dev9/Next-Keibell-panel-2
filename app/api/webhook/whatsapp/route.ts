import {NextRequest, NextResponse} from 'next/server';

import {processIncomingMessage} from '@/lib/server-only/chat/incoming/process-incoming-message';

export const GET = async (request: NextRequest) => {
  const url = new URL(request.url);
  const verifyToken = url.searchParams.get('hub.verify_token');
  const challenge = url.searchParams.get('hub.challenge');

  if (verifyToken === 'keibell') {
    return new NextResponse(challenge);
  }

  return NextResponse.json(
    {message: 'Forbidden: Invalid verify token'},
    {status: 403},
  );
};

export const POST = async (request: NextRequest) => {
  try {
    const data = await request.json();
    const {object, entry} = data;

    for (const e of entry) {
      const contacts = e?.changes[0]?.value?.contacts || [];
      const messages = e?.changes[0]?.value?.messages || [];

      // Iterate over messages
      for (const message of messages) {
        const userPhoneNumber = message.from;
        const formattedNumber = `+${userPhoneNumber}`;
        const messageText = message.text?.body || '';
        const messageTimestamp = message.timestamp || '';
        const senderName = contacts[0]?.profile?.name;

        await processIncomingMessage(
          formattedNumber,
          messageText,
          messageTimestamp,
          'whatsapp',
          senderName,
        );
      }
    }

    return NextResponse.json(
      {success: true, message: 'Messages processed successfully'},
      {status: 200},
    );
  } catch (error) {
    return NextResponse.json(
      {success: false, message: 'Error processing webhook'},
      {status: 400},
    );
  }
};
