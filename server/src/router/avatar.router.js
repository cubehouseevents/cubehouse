import { Router } from 'express';
import multer from 'multer';
import { createAvatar, getAllAvatars } from '../controller/avatar.controller.js';
import { uploadAvatar } from '../middleware/avatar-upload.middleware.js';

const avatarRouter = Router();

avatarRouter.post('/avatar', uploadAvatar, createAvatar);
avatarRouter.get('/avatars', getAllAvatars);

export default avatarRouter;
