import express from "express";
import env from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import AdminRouter from "./src/Module/Admin/Admin.routes.js";
import userRouter from "./src/Module/Users/user.routes.js"
import otprouter from "./src/Module/OTP/otp.routes.js";
import CourseRouter from "./src/Module/Courses/Courses.routes.js";
import PurcaseRouter from "./src/Module/Purchase/purchase.routes.js";
import checkoutRouter from "./src/Module/Checkout/checkout.routes.js";
import BookRouter from "./src/Module/Books/Book.routes.js";
import SupportRouter from "./src/Module/Get in touch/support.routes.js";
import path from "path"
env.config();

// database Connection Establish

mongoose.connect(process.env.Database_URI).then(()=>{
    console.log("mongodb connected");
}).catch((err)=>{
    console.log(err);
})


const app = express();
const Port = process.env.Port
   



app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());

app.use("/admin",AdminRouter);
app.use("/api",userRouter,otprouter,CourseRouter,PurcaseRouter,checkoutRouter,BookRouter,SupportRouter)
app.use("/image",express.static(path.join(process.cwd(),"/uploads")));




app.listen(Port,()=>{
    console.log(`Server is running on port ${Port}`);
})