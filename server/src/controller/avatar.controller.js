import Avatar from "../model/avatar.model.js";
import { r2 } from '../config/cloudflare-r2.config.js';
import sharp from "sharp";
import { PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import redis from '../config/redis.config.js';

const R2_BUCKET_NAME = process.env.R2_BUCKET_NAME;
const R2_PUBLIC_URL = process.env.R2_PUBLIC_URL;

export const createAvatar = async (req, res) => {
    const { title, description } = req.body;

    if (!title) {
        return res.status(400).json({
            success: false,
            message: `Avatar title is required.`
        })
    }

    if (!R2_BUCKET_NAME || !R2_PUBLIC_URL) {
        return res.status(500).json({
            success: false,
            message: `Avatar storage is not configured.`
        })
    }

    const avatarBuffer = await sharp(req.file.buffer)
        .resize(512, 512, {fit: 'cover'})
        .webp({ quality: 85 })
        .toBuffer();
    const avatar = new Avatar({
        title,
        description
    })
    const object = {
        Bucket: R2_BUCKET_NAME  ,
        Key: `avatars/${avatar.id}.webp`
    }
    avatar.url = `${R2_PUBLIC_URL.replace(/\/+$/, '')}/${object.Key}`;

    try {
        await r2.send(new PutObjectCommand({
            ...object,
            Body: avatarBuffer,
            ContentType: "image/webp"
        }))

        try {
            await avatar.save();
        } catch (error) {
            await r2.send(new DeleteObjectCommand(object)).catch((cleanUpError) => {
                console.error(`Error cleaning up avatar upload:\n${cleanUpError}`)
            })
            throw error;
        }

        const invalidateCacheResult = await redis.del(`avatar:all`);
        
        return res.status(201).json({
            success: true,
            message: `Avatar created successfully.`,
            data: avatar
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || `Error creating avatar.`
        })
    }
}

export const getAllAvatars = async (req, res) => {
    try {
        // check in redis cache
        const key = `avatar:all`
        let redisAvatars = await redis.get(key);

        redisAvatars = JSON.parse(redisAvatars)

        if (redisAvatars) {
            return res.status(200).json({
                success: true,
                source: "redis",
                message: `avatars fetched successfully`,
                count: redisAvatars.length,
                data: redisAvatars
            })
        }

        const avatars = await Avatar.find({}, {
            title: 1,
            url: 1
        });

        if (!avatars) {
            return res.status(400).json({
                success: false,
                message: `An unexpected error occurred while fetching avatars.`
            })
        }


        const result = await redis.set(key, JSON.stringify(avatars), 'EX', 3600);

        res.status(200).json({
            success: true,
            source: "mongodb",
            message: `Avatars fetched successfully`,
            count: avatars.length,
            data: avatars
        });

    } catch (error) {
        console.error(`Error fetching avatars.`)
        res.status(500).json({
            success: false,
            message: error.message || `Internal server error.`
        })
    }
}

