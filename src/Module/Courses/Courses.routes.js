import { Router } from "express";
import Authorization from "../../../Middleware/Authorization.js"
import { addcourse,getallcourses,getTopcourses} from "./Courses.controller.js";
import upload from "../../../Middleware/Multer.js"



const CourseRouter = Router();

CourseRouter.post("/addcourse",Authorization,upload.single("courseimg"),addcourse);
CourseRouter.get("/getallcourse",getallcourses);
CourseRouter.get("/gettopcourse",getTopcourses);


export default CourseRouter; 