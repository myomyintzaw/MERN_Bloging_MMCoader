import ArticleModel from "../Models/ArticleModel.js";


const LikeController = {
    articleLike: async (req, res) => {
    // res.json("article like");

        const { article_id } = req.body;
        await ArticleModel.findByIdAndUpdate(article_id, {
            $inc: { like_count: 1 },
        });
        res.json("success");
    },

}

export default LikeController;