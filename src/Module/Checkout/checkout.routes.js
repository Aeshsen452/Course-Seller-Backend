import { checkout,getallcheckout } from "./checkout.controller.js";
import Authorization from "../../../Middleware/Authorization.js";
import { Router } from "express";

const checkoutRouter = Router();

checkoutRouter.post("/addtocart",Authorization,checkout);
checkoutRouter.get("/getallcheckout",Authorization,getallcheckout);


export default checkoutRouter;