'use server';

import axios from 'axios';
import twilio from 'twilio';

import {mailer} from '@/lib/email/mailer';
import connectMongo from '@/lib/mongo';
import {Messages} from '@/lib/mongo/models/Messages';

connectMongo();
export async function sendMessage(conversationId: string, opt: any) {
  const newMessage = await Messages.create({
    conversation: conversationId,
    text: opt.text,
    channel: opt.channel,
  });
  if (opt.emailParams) {
    const sent = await mailer
      .sendMail({
        ...opt.emailParams,
        from: {
          name: 'Keibell',
          address: 'hola@pecolo.es',
        },
      })
      .catch(err => {
        console.error(err);
      });
    if (sent && 'accepted' in sent) {
      opt.emailStatus = sent.accepted.length > 0 ? 'accepted' : 'rejected';
    } else {
      opt.emailStatus = 'rejected';
    }
    opt.emailSubject = opt.emailParams.subject;
    delete opt.emailParams;
    await Messages.updateOne(
      {_id: newMessage._id},
      {
        emailStatus: opt.emailStatus,
      },
    );
  }

  if (opt.channel === 'whatsapp') {
    const data = {
      messaging_product: 'whatsapp',
      to: opt.phone,
      type: 'text',
      text: {
        body: opt.text,
      },
    };

    const res = await axios.post(
      'https://graph.facebook.com/v19.0/409686992238424/messages',
      data,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.NEXT_PRIVATE_WP_API_KEY}`,
        },
      },
    );
  }

  if (opt.channel === 'sms') {
    const client = twilio(
      process.env.NEXT_PRIVATE_TWILIO_ACCOUNT_SID || '',
      process.env.NEXT_PRIVATE_TWILIO_AUTH_TOKEN || '',
    );
    await client.messages.create({
      body: opt.text,
      from: process.env.NEXT_PRIVATE_TWILIO_SMS_PHONE_NUMBER,
      to: `+${opt.phone}`,
    });
  }
}
