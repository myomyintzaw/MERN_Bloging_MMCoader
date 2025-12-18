import mongoose from "mongoose";
import dotenv from 'dotenv';
import TagModel from "../Models/TagModel.js";
import slug from "slug";
import LanguageModel from "../Models/LanguageModel.js";

dotenv.config();
const mongourl=process.env.MONGO;
mongoose.connect(mongourl).then((d)=>{
    console.log("database connected");
});

const tags=["နည်းလမ်းများ","Web Development","Design","UI/UX"];
const languages=["php","nodejs","laravel","jquery"];

(async ()=>{
    tags.map(async (d)=>{
        await TagModel.create({
            slug:slug(d),
            name:d,
        });
    });


   languages.map(async(d)=>{
    await LanguageModel.create({
        slug:slug(d),
        name:d,
    });
   });

   console.log("seeding success");

})();