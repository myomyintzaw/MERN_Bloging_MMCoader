
import jwt from "jsonwebtoken";

const CheckAuth=(req,res,next)=>{
    // console.log(req.body);
      const { accessToken } = req.cookies;
      const jwt_secret = process.env.JWT_SECRET;

      if(!jwt_secret){
        return res.json("not_auth");
      }
      jwt.verify(accessToken, jwt_secret, (err, data) => {
        if (err) {
          return res.json("not_auth");
        }
        // return res.json(data);
        req.authUser=data;
        next();
      });
};

export default CheckAuth;