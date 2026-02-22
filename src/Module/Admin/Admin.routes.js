import { Router } from "express";
import Authorization from "../../../Middleware/Authorization.js"
import { AdminLogin,createAdmin,updateadminprofile,getallusers,updateuserstatus,
        getallinstitute,getdashboarddata,updateplanstatus,getrevenue,getcoursepurchasedetails,updatecoursestatus
} from "./Admin.controller.js";


const AdminRouter = Router();

AdminRouter.post("/create",createAdmin);
AdminRouter.post("/login",AdminLogin);
AdminRouter.patch("/updateprofile",Authorization,updateadminprofile);
AdminRouter.get("/getusersinfo",Authorization,getallusers);
AdminRouter.patch("/updateuserstatus/:userid",Authorization,updateuserstatus)
AdminRouter.get("/getinstituteinfo",Authorization,getallinstitute);
AdminRouter.get("/dashboard",Authorization,getdashboarddata);
AdminRouter.patch("/updateplanstatus/:purchaseid",Authorization,updateplanstatus);
AdminRouter.get("/getusersrevenue",Authorization,getrevenue);
AdminRouter.get("/getdetailscourse/:tokenid",Authorization,getcoursepurchasedetails);
AdminRouter.patch("/updatecoursestatus/:purchaseid",Authorization,updatecoursestatus);

export default AdminRouter; 