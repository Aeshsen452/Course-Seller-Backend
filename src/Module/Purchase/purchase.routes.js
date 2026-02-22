import { Router } from "express";
import Authorization from "../../../Middleware/Authorization.js"
import { purchasecourse,getallpurchasecourse} from "./purchase.controller.js";


const PurcaseRouter = Router();

PurcaseRouter.post("/purchasecourses",Authorization,purchasecourse);
PurcaseRouter.get("/getallpurchasehistory",Authorization,getallpurchasecourse);


export default PurcaseRouter; 