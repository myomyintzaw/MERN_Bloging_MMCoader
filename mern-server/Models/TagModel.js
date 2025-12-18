import mongoose from "mongoose";

const TagScheam = new mongoose.Schema({
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true, unique: true },
}, 
);

export default mongoose.model("tags",TagScheam);