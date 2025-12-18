
import LanguageModel from "../Models/LanguageModel.js";
import TagModel from "../Models/TagModel.js";
import ArticleModel from "../Models/ArticleModel.js";
import slug from "slug";
import slugify from "slugify";




export const getTagLanguage = async (req, res) => {
   console.log(req.authUser);
   const tagData = await TagModel.find();
   const languageData = await LanguageModel.find();

   const tag = [];
   tagData.map((d) => {
      tag.push({ value: d.slug, label: d.name });
   });

   const language = [];
   languageData.map((d) => {
      language.push({ value: d.slug, label: d.name });
   });

   res.json({ language, tag });
};



export const all = async (req, res) => {
   const { page } = req.query;
   const { authUser } = req;
   // 👇 FILTER by logged-in user
    const query = { user: authUser.id };
   console.log(page);

   const currentpage = page;
   const limit = 2;
   const skip = (page - 1) * limit;
   console.log(limit, skip);
   const article = await ArticleModel.find(query).limit(limit).skip(skip);
   const articleCount = await ArticleModel.countDocuments();
   const totalPage = Math.ceil(articleCount / limit);
   //  res.json(article);
   res.json({ current_page: currentpage, total_page: totalPage, article: article, });
};




export const store = async (req, res) => {
   const { files, body } = req;
   const { authUser } = req;


   if (!files) {
      return res.status(400).json({ error: "Image is required" });
   }

   // try {
   //    const body = req.body;
   //    const fileName = req.file?.filename;   // if using multer
   //    const dataTags = JSON.parse(body.tags || "[]");
   //    const dataLanguage = JSON.parse(body.languages || "[]");

   //    // ---------------------------
   //    // 🔍 VALIDATION SECTION
   //    // ---------------------------

   //    if (!body.title || body.title.trim() === "") {
   //       return res.status(400).json({ error: "Title is required" });

   //    }

   //    // Validate ReactQuill
   //    if (isQuillEmpty(description)) {
   //       toast.error("Description is required");
   //       return;
   //    }
   //    if (!files) {
   //       return res.status(400).json({ error: "Image is required" });
   //    }

   //    if (!Array.isArray(dataTags) || dataTags.length === 0) {
   //       return res.status(400).json({ error: "At least one tag is required" });
   //    }

   //    if (!Array.isArray(dataLanguage) || dataLanguage.length === 0) {
   //       return res.status(400).json({ error: "At least one language is required" });
   //    }


   // } catch (err) {
   //    console.error(err);
   //    return res.status(500).json({ error: "Check Something" });
   // }


   //*image upload

   const fileName = files.image.name;
   console.log(fileName);
   const filePath = "public/images/" + fileName;
   files.image.mv(filePath, (err) => {
      console.log(err);
   });
   // res.json("stoe");


   // res.json(body);

   //*prepare for tags
   const reqTags = JSON.parse(body.tags);
   const tagQuery = [];
   reqTags.map((t) => {
      tagQuery.push({ slug: t.value });
   });
   const dataTags = await TagModel.find({
      $or: tagQuery,
   });


   //*prepare for language
   const reqLanguages = JSON.parse(body.languages);
   const languageQuery = [];
   reqLanguages.map((l) => {
      languageQuery.push({ slug: l.value });
   });
   const dataLanguage = await LanguageModel.find({
      $or: languageQuery,
   });


   //   const slug = slugify(body.title, { lower: true, strict: true });
   await ArticleModel.create({
      slug: slug(body.title),
      title: body.title,
      description: body.description,
      tags: dataTags,
      languages: dataLanguage,
      image: fileName,
      user: authUser.id,
   })
   res.json("success");
};


export const edit = async (req, res) => {
   // res.json(req.params);
   const article = await ArticleModel.findOne({ _id: req.params.slug }); // find return []/ findOne return Obj
   res.json(article);
};


export const update = async (req, res) => {
   // res.json("update request");
   const { files, body, params } = req;
   const dbData = await ArticleModel.findOne({ _id: params.id });

   if (files) {
      //image upload
      var fileName = files.image.name;
      console.log(fileName);
      const filePath = "public/images/" + fileName;
      files.image.mv(filePath, (err) => {
         console.log(err);
      });

   } else {
      fileName = dbData.image;
   }



   //*prepare for tags
   const reqTags = JSON.parse(body.tags);
   const tagQuery = [];
   reqTags.map((t) => {
      tagQuery.push({ slug: t.value });
   });
   const dataTags = await TagModel.find({
      $or: tagQuery,
   });


   //*prepare for language
   const reqLanguages = JSON.parse(body.languages);
   const languageQuery = [];
   reqLanguages.map((l) => {
      languageQuery.push({ slug: l.value });
   });
   const dataLanguage = await LanguageModel.find({
      $or: languageQuery,
   });



   await ArticleModel.findByIdAndUpdate(params.id, {
      slug: slug(body.title),
      title: body.title,
      description: body.description,
      tags: dataTags,
      languages: dataLanguage,
      image: fileName,
   })
   res.json(fileName);
};

export const destory = async (req, res) => {
   // res.json("delete request");
   //  const id = await ArticleModel.findOne({ _id: req.params.slug }); 

   //  if(id){
   await ArticleModel.findByIdAndDelete({ _id: req.params.id });

   res.json("delete")
   //  }

   //  export const destroy=async(req,res)=>{
   //  // res.send("delete");
   //   const {id}=req.params;
   //   await DataModel.findByIdAndDelete(id);
   //   res.redirect("/");
   // };

};

