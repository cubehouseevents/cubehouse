import User from '../model/user.model.js';
import Vendor from "../model/vendor.model.js";
import { v7 as uuidv7 } from "uuid";
import { sendEmail } from "../service/email.service.js";
import redis from '../config/redis.config.js';
import { generateNumericOTP } from "../util/generateNumericOTP.util.js";
import argon2 from "argon2";
import { ROLE } from '../constant/role.constant.js';

export const sendUserOtpVerificationEmail = async (req, res) => {
    try {
        const { email } = req.body;

        const result = await User.findOne({ email });

        if (!result) {
            return res.status(404).json({
                success: false,
                message: `email not registered.`
            })
        }

        if (result.emailVerified == true) {
            return res.status(200).json({
                success: true,
                message: `email already verified`
            })
        }

        if (!(result.role == ROLE.USER)) {
            return res.status(403).json({
                success: false,
                message: `You are not eligible for this portal.\nKindly login to ${ROLE.VENDOR} portal.`
            })
        }

        const key = `signup-otp:${email}`
        const otp = generateNumericOTP();
        const hash = await argon2.hash(otp);

        const text = `Your otp for Email Verification:\n\n${otp}`;
        const subject = `Cube House email verification.`

        const emailResult = await sendEmail({
            to: email,
            subject: subject,
            text: text
        })

        if (!emailResult.messageId) {
            return res.status(200).json({
                success: false,
                message: `Failed to send otp.`
            })
        }

        const redisResult = await redis
            .multi()
            .hset(key, { hash: hash, tries: 5 })
            .expire(key, 300)
            .exec();

        if (!redisResult || redisResult.some(([error]) => error)) {
            res.status(500).json({
                success: true,
                message: `Email was sent, but verification could not be initialized. Request a new OTP.`
            })
        }

        return res.status(200).json({
            success: true,
            message: `OTP sent successfully.`
        })


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || `Error send otp.`
        })
    }
}

export const validateUserOtpVerificationEmail = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(404).json({
                success: false,
                message: `Missing email or otp.`
            })
        }

        const key = `signup-otp:${email}`;

        const data = await redis.hgetall(key);

        if (!data.hash) {
            return res.status(404).json({
                success: false,
                message: `OTP expired or not found.`
            })
        }

        const isMatch = await argon2.verify(data.hash, otp);

        if (!isMatch) {
            const remaining = await redis.hincrby(key, 'tries', -1);

            if (remaining <= 0) {
                await redis.del(key);
                return res.status(429).json({
                    success: false,
                    message: `Too many incorrect attempts. Request a new otp`
                })
            }

            res.set({
                'tries': `${remaining}`
            })
            res.status(400).json({
                success: false,
                message: `Incorrect OTP.`
            })
        }

        const result = await User.updateOne({ email }, { $set: { emailVerified: true }});
        await redis.del(key);

        if (result.modifiedCount === 0) {
            return res.status(400).json({
                success: false,
                message: `An unexpected error occurred.`
            })
        }

        res.status(200).json({
            success: true,
            message: `Email verified successfully`
        })


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || `Error verifying email`
        })
    }
}

export const sendVendorOtpVerificationEmail = async (req, res) => {
    try {
        const { email } = req.body;

        const result = await Vendor.findOne({ email });

        if (!result) {
            return res.status(404).json({
                success: false,
                message: `email not registered.`
            })
        }

        if (result.emailVerified == true) {
            return res.status(200).json({
                success: true,
                message: `email already verified`
            })
        }

        if (!(result.role == ROLE.VENDOR)) {
            return res.status(403).json({
                success: false,
                message: `You are not eligible for this portal.\nKindly login to ${ROLE.USER} portal.`
            })
        }

        const key = `signup-otp:${email}`
        const otp = generateNumericOTP();
        const hash = await argon2.hash(otp);

        const text = `Your otp for Email Verification:\n\n${otp}`;
        const subject = `Cube House email verification.`

        const emailResult = await sendEmail({
            to: email,
            subject: subject,
            text: text
        })

        if (!emailResult.messageId) {
            return res.status(200).json({
                success: false,
                message: `Failed to send otp.`
            })
        }

        const redisResult = await redis
            .multi()
            .hset(key, { hash: hash, tries: 5 })
            .expire(key, 300)
            .exec();

        if (!redisResult || redisResult.some(([error]) => error)) {
            res.status(500).json({
                success: true,
                message: `Email was sent, but verification could not be initialized. Request a new OTP.`
            })
        }

        return res.status(200).json({
            success: true,
            message: `OTP sent successfully.`
        })


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || `Error send otp.`
        })
    }
}

export const validateVendorOtpVerificationEmail = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(404).json({
                success: false,
                message: `Missing email or otp.`
            })
        }

        const key = `signup-otp:${email}`;

        const data = await redis.hgetall(key);

        if (!data.hash) {
            return res.status(404).json({
                success: false,
                message: `OTP expired or not found.`
            })
        }

        const isMatch = await argon2.verify(data.hash, otp);

        if (!isMatch) {
            const remaining = await redis.hincrby(key, 'tries', -1);

            if (remaining <= 0) {
                await redis.del(key);
                return res.status(429).json({
                    success: false,
                    message: `Too many incorrect attempts. Request a new otp`
                })
            }

            res.set({
                'tries': `${remaining}`
            })
            res.status(400).json({
                success: false,
                message: `Incorrect OTP.`
            })
        }

        const result = await Vendor.updateOne({ email }, { $set: { emailVerified: true }});
        await redis.del(key);

        if (result.modifiedCount === 0) {
            return res.status(400).json({
                success: false,
                message: `An unexpected error occurred.`
            })
        }

        res.status(200).json({
            success: true,
            message: `Email verified successfully`
        })


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || `Error verifying email`
        })
    }
}