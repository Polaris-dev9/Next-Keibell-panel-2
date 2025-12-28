import {createTransport} from 'nodemailer';

const getTransport = () => {
  return createTransport({
    host: process.env.NEXT_PRIVATE_EMAIL_HOST,
    port: Number(process.env.NEXT_PRIVATE_EMAIL_PORT),
    secure: false,
    auth: {
      user: process.env.NEXT_PRIVATE_EMAIL_USERNAME,
      pass: process.env.NEXT_PRIVATE_EMAIL_PASSWORD,
    },
  });
};

export const mailer = getTransport();
