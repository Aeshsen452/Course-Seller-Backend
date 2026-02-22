import { Router } from "express";
import Authorization from "../../../Middleware/Authorization.js"
import { Signup,Login,updateprofile,getuserandinstitueinfo,changepassword } from "./user.controller.js";
import upload from "../../../Middleware/Multer.js"


const userRouter = Router();

userRouter.post("/signup",Signup);
userRouter.post("/login",Login);
userRouter.patch("/update",upload.single("profileimg"),Authorization,updateprofile);
userRouter.get("/getinfo",Authorization,getuserandinstitueinfo)
userRouter.patch("/changepassword",Authorization,changepassword);



export default userRouter; 