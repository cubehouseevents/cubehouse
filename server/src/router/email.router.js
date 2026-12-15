import { sendOtpVerificationEmail, validateOtpVerificationEmail } from "../controller/email.controller.js";
import { Router } from 'express';

const emailRouter = Router();

emailRouter.post('/email/send-otp', sendOtpVerificationEmail);
emailRouter.post('/email/verify-otp', validateOtpVerificationEmail);

export default emailRouter;