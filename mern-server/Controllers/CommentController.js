import ArticleCommentModel from "../Models/ArticleCommentModel.js";
import ArticleModel from "../Models/ArticleModel.js";

const CommentController = {
    store: async (req, res) => {
        // console.log(req.authUser);
        const { id } = req.authUser;
        const { article_id,comment } = req.body;
        const data = await ArticleCommentModel.create({
            user: id,
            article: article_id,
            comment,
        });
        await ArticleModel.findByIdAndUpdate(article_id,{
            $inc:{comment_count:1},
        });
        res.json(data);
    },
};

export default CommentController;