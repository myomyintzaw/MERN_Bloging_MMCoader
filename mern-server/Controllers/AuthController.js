import validator from "indicative/validator.js";
import { successJson, errorJson } from "./Utils/JsonRes.js";
import UserModel from "../Models/UserModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  const { email, password } = req.body;
  console.log(req.body);


  const finduser = await UserModel.findOne({ email });
  if (!finduser) {
    return res.json(errorJson("email_not_found"));
  }

  const isPasswordValid = bcrypt.compareSync(password, finduser.password);
  if (!isPasswordValid) {
    // return res.status(401).json(errorJson("wrong_password"));
    return res.json(errorJson("wrong_password"));
  }
  //  console.log(isPasswordValid);

  const accessToken = jwt.sign({ username: finduser.username, id: finduser._id }, process.env.JWT_SECRET, 
    { expiresIn: '1d' }
  );
  res.cookie("accessToken", accessToken, { httpOnly: true });
  return res.json(successJson("login_successful", { id: finduser._id, username: finduser.username }));
};




export const register = (req, res) => {
  // console.log(req.body);
  // console.log(req.body.name);

  validator.validateAll(req.body, {
    name: "min:2|max:20|required",
    email: "required|email",
    password: "required|min:2|max:20",
  })
    .then(async () => {
      const salt = bcrypt.genSaltSync(10);
      const hashedPassword = bcrypt.hashSync(req.body.password, salt);

      const createuser = await UserModel.create({
        username: req.body.name,
        email: req.body.email,
        password: hashedPassword,
      });
      const accessToken = jwt.sign(
        { username: createuser.username, id: createuser._id, email: createuser.email },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
      );

      res.cookie("accessToken", accessToken, { httpOnly: true });
      // return res.json(successJson("user created successfully", { user: createuser, accessToken: accessToken }));
      return res.json(successJson("success",{id:createuser._id,username:createuser.username,}));
      

      // res.cookie("accessToken",accessToken,{hashedPassword:true,httpOnly:true,sameSite:'Lax',maxAge:24*60*60*1000});
      // return res.json(successJson("User registered successfully",{user:createuser,accessToken:accessToken}));

      // res.json({message:"Validation passed",data:data});
      // return res.send(successJson("Validation passed",data));
    }).catch((errors) => {
      //   return  res.status(422).json({message:"Validation failed",errors:errors});
      // return res.status(422).send(errorJson("Validation failed",errors));
      return res.json(errorJson("validate_error", errors));

    });
};




export const checkAuth = (req, res) => {
  const { accessToken } = req.cookies;
  const jwt_secret = process.env.JWT_SECRET;
  jwt.verify(accessToken, jwt_secret, (err, data) => {
    if (err) {
      return res.json("not_auth");
    }
    return res.json(data);
  });
};


export const logout=(req,res)=>{
  res.clearCookie("accessToken");
  res.json("success");
};