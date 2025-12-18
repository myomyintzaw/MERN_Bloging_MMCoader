import express from 'express';
import dotenv from 'dotenv';
import AuthRouter from './Routes/AuthRouter.js';
import ArticleRouter from './Routes/ArticleRouter.js';
import ProfileRouter from './Routes/Profilerouter.js';
import mongoose from 'mongoose';
import UserModel from './Models/UserModel.js';
import { errorJson, successJson } from './Controllers/Utils/JsonRes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import fileupload from 'express-fileupload';
import DataRouter from './Routes/DataRouter.js';
import ArticleCommentModel from './Models/ArticleCommentModel.js';
import CommentRouter from './Routes/CommentRouter.js';
import LikeRouter from './Routes/LikeRouter.js';
import ArticleModel from './Models/ArticleModel.js';



const app = express();

dotenv.config();

//db connection
const mongo_url = process.env.MONGO;
mongoose.connect(mongo_url).then(() => {
  console.log("Database connected successfully");
}).catch((err) => {
  console.log("Database connection failed", err);
});

const PORT = process.env.PORT || 5000;




// middleware
app.use(fileupload());
//   app.use(fileupload({
//   limits: { fileSize: 50 * 1024 * 1024 },
// }));

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));


//route middleware
app.use("/api", AuthRouter);
app.use("/api/auth/article", ArticleRouter);
app.use("/api/auth", ProfileRouter);
app.use("/api", DataRouter);
app.use("/api",CommentRouter);
app.use("/api/",LikeRouter);



app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});




//!test route
app.get("/test", async (req, res) => {
  // await ArticleModel.updateMany({},{user:"692b2c3f86a7ff3260dd95d3",},{strict:false});
  // res.json("ok");
  const data=await ArticleModel.find().populate("user","+ name");
  res.json(data);

  //test1
  // const data=await ArticleCommentModel.create({
  //   article:"6933e0c7d2091fb883e8dfbf",
  //   user:"692a16dec34536093241df61",
  //   comment:"Thanks for sharing b2",
  // });
  //test1.1
  // const data = await ArticleCommentModel.find().populate("user","-password");
  // res.json(data);
   

  //   await UserModel.create({
  //     username: "Aaee ieo",
  //     email:"dfd@gmaile.com",
  //     password:"idjfijedf0"
  //   }).then((user)=>{
  //     res.json(user);
  //   }).catch((err)=>{
  //     res.status(500).json({error:"Failed to create user"});
  //   });
  // return;
  ////////////////////------////////////////////////
  //  await UserModel.find({}).then((users)=>{
  //     res.json(users);
  //  }).catch((err)=>{
  //     res.status(500).json({error:"Failed to fetch users"});
  //  });


});




// app.get("/test",async (req, res) => {
//   // res.json(successJson("validate_error",[{name:'required'}]));
//   res.json(errorJson("validate_error",[{name:'required'}]));

// });