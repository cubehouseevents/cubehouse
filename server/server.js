import app from "./src/app.js";
import dotenv from 'dotenv';
dotenv.config();

const PORT = Number(process.env.PORT);
const HOST = String(process.env.HOST);

if (!PORT || !HOST) {
    throw new Error(`Missing configurations.\n${PORT} & ${HOST} are not defined.`)
}

app.listen(PORT, HOST, () => {
    console.log(`Server is running on http:${HOST}:${PORT}`)
})