import { Router } from "express";
import Authorization from "../../../Middleware/Authorization.js"
import { addbook,getallbooks } from "./Book.controller.js";
import upload from "../../../Middleware/Multer.js"

const BookRouter = Router();

BookRouter.post("/addbook",Authorization,upload.single("bookimg"),addbook);
BookRouter.get("/getallbooks",getallbooks);


export default BookRouter; 