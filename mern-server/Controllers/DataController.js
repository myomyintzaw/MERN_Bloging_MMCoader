import ArticleCommentModel from "../Models/ArticleCommentModel.js";
import ArticleModel from "../Models/ArticleModel.js";
import LanguageModel from "../Models/LanguageModel.js";
import TagModel from "../Models/TagModel.js";

const DataController = {

    articleDetail: async (req, res) => {
        const id = req.params.id;
        const article = await ArticleModel.findById(id);
        await ArticleModel.findByIdAndUpdate(id, { $inc: { view_count: 1 }, });

        const comments = await ArticleCommentModel.find({ article: id, }).populate("user", "+ username");
        res.json({ article, comments, });
    },

    allArticles: async (req, res) => {
        // res.json("al");
        const { query } = req;
        const { page } = req.query;

        const limit = 2;
        const skip = (page - 1) * limit;


        const queryBuilder = [{}];
        if (query.title) {
            const title = query.title;
            queryBuilder.push({ $text: { $search: title } });
        }
        if (query.tag) {
            const tag_id = query.tag;
            queryBuilder.push({ "tags._id": tag_id });
        }
        if (query.language) {
            const language_id = query.language;
            queryBuilder.push({ "languages._id": language_id });
        }

        console.log(queryBuilder);

        const articles = await ArticleModel.find({
            $and: queryBuilder,
        }).limit(limit).skip(skip).sort({ _id: -1 });
        const articleCount = await ArticleModel.find({ $and: queryBuilder, }).countDocuments();
        const totalPage = Math.ceil(articleCount / limit);
        res.json({ articles, totalPage });
    },


    //     allArticles: async (req, res) => {
    //     try {
    //         const { query } = req;
    //         console.log(query);

    //         const articles = await ArticleModel.find({
    //             $and: [{ title: /php/i }]
    //         });

    //         res.json(articles);
    //     } catch (err) {
    //         console.error(err);
    //         res.status(500).json({ error: "Server error" });
    //     }
    // },

    // allArticles: async (req, res) => {
    //     // const{query}=req;
    //     // console.log(query);

    //     const articles = await ArticleModel.find({
    //         $and: [{ title: /a/i },{"tags._id":"692f1506e3b0a05b106ece82"},{"languages._id":"692f1506e3b0a05b106ece86"}],
    //     });
    //     res.json(articles);
    // },


    getTagLang: async (req, res) => {
        const tags = await TagModel.find();
        const langs = await LanguageModel.find();
        res.json({ tags, langs });
    },


    // //getLatestArticle data
    // getLatestArticle: async (req, res) => {
    //     const latest = await ArticleModel.find().limit(4).sort({ _id: -1 }); //Des and Aes
    //     const mostView = await ArticleModel.find().limit(4).sort({ view_count: -1 });
    //     const mostLike = await ArticleModel.find().limit(4).sort({ like_count: -1 });
    //     res.json({
    //         latest,
    //         mostView,
    //         mostLike,
    //     });
    // },



    //getLatestArticle data or get home data
    getLatestArticle: async (req, res) => {
        const latest = await ArticleModel.find().limit(4).sort({ _id: -1 }); //Des and Aes
        const mostComment=await ArticleModel.findOne().limit(1).sort({comment_count:-1}).populate("user","+ username");
        res.json({latest,mostComment});
    },



    //get TrendingArticle data
    getTrendingArticle: async (req, res) => {
        const mostView = await ArticleModel.find().limit(4).sort({ view_count: -1 });
        res.json(mostView);
    },



    //get getLoveArticle data
    getLoveArticle: async (req, res) => {
        const mostLike = await ArticleModel.find().limit(4).sort({ like_count: -1 });
        res.json(mostLike);
    },


};

export default DataController;