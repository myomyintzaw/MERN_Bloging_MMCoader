import express from 'express';
import { all, destory, getTagLanguage, store, update,edit} from '../Controllers/ArticleController.js';
import CheckAuth from '../Middleware/CheckAuth.js';
import upload from '../Middleware/upload.js';

const route=express.Router();

route.use(CheckAuth);

route.get('/tag-language',getTagLanguage);
//  route.post('/',upload,store);
 route.post('/',store);
 route.get('/',all);
 route.get('/:slug',edit);
 route.post('/:id',update);
 route.delete('/:id',destory);

//  route.delete('/:slug',destory);

export default route;