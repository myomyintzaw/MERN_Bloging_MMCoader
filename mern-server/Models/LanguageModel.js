import mongoose from "mongoose";

const LanguageScheam = new mongoose.Schema({
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true, unique: true },
}, 
);

export default  mongoose.model("languages",LanguageScheam);