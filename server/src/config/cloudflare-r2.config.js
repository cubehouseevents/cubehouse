import { S3Client } from "@aws-sdk/client-s3";
import dotenv from 'dotenv/config';

const R2_ENDPOINT = String(process.env.R2_ENDPOINT);
const R2_ACCESS_KEY_ID = String(process.env.R2_ACCESS_KEY_ID);
const R2_SECRET_ACCESS_KEY = String(process.env.R2_SECRET_ACCESS_KEY);

if (
    !R2_ENDPOINT ||
    !R2_ACCESS_KEY_ID || 
    !R2_SECRET_ACCESS_KEY
) {
    throw new Error(`Missing R2 configurations.`)
}

export const r2 = new S3Client({
    region: "auto",
    endpoint: R2_ENDPOINT,
    credentials: {
        accessKeyId: R2_ACCESS_KEY_ID,
        secretAccessKey: R2_SECRET_ACCESS_KEY
    }
})