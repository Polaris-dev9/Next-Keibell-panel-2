'use server';

import twilio from 'twilio';

const {AccessToken} = twilio.jwt;
const VoiceGrant = AccessToken.VoiceGrant;

export async function getTwilioToken() {
  const accessToken = new AccessToken(
    process.env.NEXT_PRIVATE_TWILIO_ACCOUNT_SID as string,
    process.env.NEXT_PRIVATE_TWILIO_API_KEY as string,
    process.env.NEXT_PRIVATE_TWILIO_SECRET_KEY as string,
    {
      identity: process.env.NEXT_PRIVATE_TWILIO_PHONE_NUMBER as string,
      ttl: 1440,
    },
  );

  const voiceGrant = new VoiceGrant({
    outgoingApplicationSid: process.env.NEXT_PRIVATE_TWILIO_APP_SID as string,
    incomingAllow: true,
  });

  accessToken.addGrant(voiceGrant);

  return accessToken.toJwt();
}
