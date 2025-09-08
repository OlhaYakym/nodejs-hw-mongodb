import nodemailer from 'nodemailer';
import { SMTP } from '../constants/index.js';
import { getEnvVar } from './getEnvVar.js';

const transporter = nodemailer.createTransport({
  host: 'smtp.ukr.net', // SMTP, а не IMAP
  port: 465, // SSL
  secure: true, // true для порта 465
  auth: {
    user: getEnvVar(SMTP.SMTP_USER),
    pass: getEnvVar(SMTP.SMTP_PASSWORD),
  },
});

export const sendMail = async (options) => {
  try {
    return await transporter.sendMail(options);
  } catch (err) {
    console.error('Error sending email:', err);
    throw new Error('Failed to send the email, please try again later.');
  }
};
