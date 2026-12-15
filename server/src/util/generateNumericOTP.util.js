import { randomInt } from 'node:crypto'

export const generateNumericOTP = ({ digits = 6} = {}) => {
    if (!Number.isInteger(digits) || digits < 4 || digits > 8) {
        throw RangeError(`Digit out of range.`)
    }

    return Array.from({ length: digits }, () => randomInt(0, 10)).join("");
}
