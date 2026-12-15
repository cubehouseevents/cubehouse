import mongoose from 'mongoose';
import { ROLE } from "../constant/role.constant.js";
import { USER_STATUS } from  "../constant/status.config.js";
import { v7 as uuid } from "uuid";
import { GENDERS } from '../constant/genders.constant.js';

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            trim: true,
            unique: true,
            lowercase: true,
            required: [true, "Username is mandatory."]
        },
        role: {
            type: String,
            default: ROLE.USER
        },
        name: {
            type: String,
            trim: true,
            required: [true, "Name is mandatory."],
        },
        bio: {
            type: String,
            trim: true,
            default: "Hello! i am using Cube House.",
            minLength: [3, "Description must have atleast 3 characters."],
            maxLength: [150, "Description cannot exceed 150 characters."]
        },
        avatar: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'avatar',
            default: null
        },
        email: {
            type: String,
            required: [true, "Email is mandatory."],
            unique: true,
            trim: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email.'],
        },
        emailVerified: {
            type: Boolean,
            default: false
        },
        phone: {
            type: String,
            required: [true, "Phone number is mandatory."],
            trim: true,
            match: [/^[0-9]{10}$/, "Enter a valid 10 digit number."],
            unqiue: true
        },
        gender: {
            type: String,
            required: false,
            enum: {
                values: Object.values(GENDERS),
                message: `Invalid gender selected,\n Kindly select from ${Object.values(GENDERS).join(", ")}.`
            }
        },
        interestTags: {
            type: [{ type: String, trim: true }],
            default: []
        },
        status: {
            type: String,
            trim: true,
            enum: {
                values: Object.values(USER_STATUS),
                message: `Invalid status selected.`
            },
            default: USER_STATUS.ACTIVE
        }
    },
    {
        timestamps: true,
        toJSON: {virtuals: true}
    }
)

userSchema.virtual('interests', {
    ref: 'interest',
    localField: 'interestTags',
    foreignField: 'tag',
    justOne: false
})

const User = mongoose.model('user', userSchema);
export default User;
