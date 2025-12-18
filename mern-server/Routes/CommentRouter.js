import express from 'express';
import CheckAuth from '../Middleware/CheckAuth.js';
import CommentController from '../Controllers/CommentController.js';


const CommentRouter=express.Router();
CommentRouter.use(CheckAuth);

CommentRouter.post("/article/comment", CommentController.store);

export default CommentRouter;