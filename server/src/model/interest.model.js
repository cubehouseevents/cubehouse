import mongoose from 'mongoose';
import { v7 as uuidv7 } from 'uuid';

const interestSchema = new mongoose.Schema({
    tag: {
        type: String,
        required: [true, "Interest tag is required"],
        trim: true,
        unique: true
    },
    description: {
        type: String,
        trim: true
    }
})

const Interest = mongoose.model('interest', interestSchema);
export default Interest;