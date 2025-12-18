import express from 'express';
import CheckAuth from '../Middleware/CheckAuth.js';
import LikeController from '../Controllers/LikeController.js';


const LikeRouter=express.Router();
LikeRouter.use(CheckAuth);

LikeRouter.post("/article/like",LikeController.articleLike);

export default LikeRouter;