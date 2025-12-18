import UserModel from "../Models/UserModel.js";
import bcrypt from "bcryptjs";

const ProfileController = {
    changePassword: async (req, res) => {

        //  console.log(req.authUser);   
        //  res.json(req.body);

        const { newPassword, currentPassword } = req.body;
        const authUser = req.authUser;
        const findUser = await UserModel.findOne({ _id: req.authUser.id });
        console.log(findUser);
        const comparPassword=bcrypt.compareSync(
            currentPassword,findUser.password
        );
        if(!comparPassword){
          return res.json("wrong_password");
        }

        const salt=bcrypt.genSaltSync(10);
        const hashPass=bcrypt.hashSync(newPassword,salt);
        await UserModel.findByIdAndUpdate(authUser.id,{
            password:hashPass,
        });
        return res.json("success");
    },
};

export default ProfileController;