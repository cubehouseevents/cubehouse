import { randomInt } from 'node:crypto';

export const generateAlphaNumericOTP = (digits = 4) => {
    if (!Number.isInteger(digits) || digits < 4 || digits > 8) {
        throw RangeError(`Digits out of range.`)
    }

    const characters = "abcdefghijklmnopqrstuvwxyz0123456789";

    let otp = "";

    for (let i = 0; i < digits; i++) {
        otp += characters[randomInt(0, characters.length)];
    }

    return otp
} 