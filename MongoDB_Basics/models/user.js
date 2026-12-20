import mongoose from 'mongoose';

// Schema
const userSchema = new mongoose.Schema(
{
        firstname:{
            type: String,
            required: true,
        },
        lastname:{
            type: String,
        },
        email: {
            type: String,
            unique: true,
            required: true,
        },
        jobTitle :{
            type: String,
        },
        gender:{
            type: String,
        }
}, { timestamps: true });

export const User = mongoose.model("user", userSchema);
