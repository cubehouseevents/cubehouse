import nodemailer from "nodemailer";
import dotenv from 'dotenv/config';

const SMTP_PORT = Number(process.env.SMTP_PORT);
const SMTP_HOST = String(process.env.SMTP_HOST);
const SMTP_USER = String(process.env.SMTP_USER);
const SMTP_PASS = String(process.env.SMTP_PASS);
const MAIL_FROM = String(process.env.MAIL_FROM);

if (
    !SMTP_HOST ||
    ![487,587].includes(SMTP_PORT) ||
    !SMTP_USER ||
    !SMTP_PASS ||
    !MAIL_FROM
) {
    throw new Error(`Invalid configurations for email.`)
}

const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    auth: {
        user: SMTP_USER,
        pass: SMTP_PASS
    },

    maxConnections: 10,
    maxMessages: 100,
    pool: true
})

export const sendEmail = async ({to, subject="", text="", html}) => {
    const result = await transporter.sendMail({
        to,
        subject,
        text,
        ...(html ? {html} : {})
    })

    return {
        messageId: result.messageId,
        rejeted: result.messageId
    }
}