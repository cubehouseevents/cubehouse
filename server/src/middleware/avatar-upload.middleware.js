import multer from 'multer';
import { fileTypeFromBuffer } from 'file-type';

const allowedTypes = new Set(['image/png', 'image/jpg', 'image/jpeg', 'image/webp']);

const parseUpload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 2 * 1024 * 1024, files: 1, fields: 2 }
}).single('file')

export const uploadAvatar = (req, res, next) => {
    parseUpload(req, res, async (error) => {
        if (error instanceof multer.MulterError) {
            const tooLarge = error.code === 'LIMIT_FILE_SIZE';

            return res.status(tooLarge ? 413 : 400).json({
                success: false,
                message: tooLarge ? `Avatar must be 2 MiB or smaller` : error.message
            })
        }

        if (error) return next(error);

        if (!req.file?.size) {
            return res.status(400).json({
                success: false,
                message: `Send a file in the file field`
            })
        }

        const type = await fileTypeFromBuffer(req.file.buffer).catch(() => undefined)

        if (!allowedTypes.has(type?.mime)) {
            return res.status(400).json({
                success: false,
                message: "Invalid file type"
            })
        }

        next();
    })
}