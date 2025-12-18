import express from 'express';
import { checkAuth, login, logout, register } from '../Controllers/AuthController.js';


const route=express.Router();

route.post('/login',login);
route.post('/register',register);
route.get('/checkAuth',checkAuth);
route.post('/logout',logout);
 

export default route;