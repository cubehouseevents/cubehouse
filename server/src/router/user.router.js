import { createUser, getVerifiedUserByUsername, getVerifiedUsers, getAllUsers } from '../controller/user.controller.js';
import { Router } from 'express';

const userRouter = Router();

userRouter.post('/user', createUser);
userRouter.get('/user', getVerifiedUsers);
userRouter.get('/users', getAllUsers);
userRouter.get('/user/:username', getVerifiedUserByUsername);

export default userRouter;