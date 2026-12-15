import mongoose from 'mongoose';
import { v7 as uuidv7 } from 'uuid';
import { ROLE } from "../constant/role.constant.js";
import { DOMAINS, SUBDOMAINS } from "../constant/domains.constant.js";

const vendorSchema = new mongoose.Schema(
    {
        vendorname: {
            type: String,
            trim: true,
            required: [true, "Organization identifier name is required"],
            unique: true,
            lowerCase: true
        },
        name: {
            type: String,
            trim: true,
            required: [true, "Organization name is mandatory"]
        },
        role: {
            type: String,
            default: ROLE.VENDOR
        },
        description: {
            type: String,
            trim: true,
            default: "Hello! i am using Cube House.",
            minLength: [3, "Description must have atleast 3 characters."],
            maxLength: [256, "Description cannot exceed 256 characters."]
        },
        phone: {
            type: String,
            trim: true,
            required: [true, "Phone number is required"],
            unique: true,
            match: [/^[0-9]{10}$/, "Enter a valid 10 digit phone number"]
        },
        email: {
            type: String,
            required: [true, "Email is mandatory."],
            unique: true,
            trim: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format."]
        },
        emailVerified: {
            type: Boolean,
            default: false
        },
        logo: {
            type: String,
            trim: true,
            default: ""
        }, 
        domain: {
            type: String,
            required: false,
            enum: {
                values: Object.values(DOMAINS),
                message: 'Invalid domain selected.'
            },
            default: DOMAINS.OTHER
        },
        subdomain: {
            type: String,
            required: false,
            validate: {
                validator: function (value) {
                    if (value == null) return true  

                    return Object.values(SUBDOMAINS[this.domain] ?? {}).includes(value);
                },
                message: "Invalid sibdomain for the selected domain."
            },
            default: SUBDOMAINS[DOMAINS.OTHER].OTHER        }
    }, 
    {
        timestamps: true
    }
)

const Vendor = mongoose.model('vendor', vendorSchema);
export default Vendor;