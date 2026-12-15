import mongoose from 'mongoose';

const avatarSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Avatar name is mandatory."],
            trim: true
        },
        description: {
            type: String,
            required: false,
            trim: true
        },
        url: {
            type: String, 
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
)

const Avatar = mongoose.model('avatar', avatarSchema);
export default Avatar;