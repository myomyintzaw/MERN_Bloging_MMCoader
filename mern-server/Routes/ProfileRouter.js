import express from 'express';
import ProfileController from '../Controllers/ProfileController.js';
import CheckAuth from '../Middleware/CheckAuth.js';


const ProfileRouter=express.Router();

ProfileRouter.use(CheckAuth);

ProfileRouter.post('/change-password',ProfileController.changePassword);

export default ProfileRouter;