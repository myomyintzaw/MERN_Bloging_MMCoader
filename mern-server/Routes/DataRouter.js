import express from "express";
import DataController from "../Controllers/DataController.js";

const DataRouter=express.Router();

DataRouter.get("/get-taglang",DataController.getTagLang);
DataRouter.get("/get-latest-article",DataController.getLatestArticle);
DataRouter.get("/get-trending-article",DataController.getTrendingArticle);
DataRouter.get("/get-love-article",DataController.getLoveArticle);
DataRouter.get("/articles",DataController.allArticles);
DataRouter.get("/article/:id",DataController.articleDetail);


export default DataRouter;