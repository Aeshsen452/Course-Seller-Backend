import coursemodel from "./Courses.model.js";
import adminmodel from "../Admin/Admin.model.js";

export const addcourse = async (req, res) => {
    try {
        const adminid = req.user?._id;
        if (!adminid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" });
        }
        const verifyadminid = await adminmodel.findById(adminid);
        if (!verifyadminid) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" });
        }
        const courseimage = req?.file?.filename;
        if(!req.body){
            return res.status(400).json({status:400,success:false,message:"body should not be empty"})
        }
        const {coursename} = req.body;
        if( !coursename || !courseimage ){
            return res.status(400).json({"status": 400, "success": false, "message": "All field are required" })
        }
        
        const addcourse = new coursemodel({
            courseimage,
            coursename
        });
        await addcourse.save();

       return res.status(201).json({ "status": 201, "success": true, "message": "course add successfully" })

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}

export const getallcourses = async(req,res) =>{
    try {
        //  const platformuserid = req.user?._id;
        // if (!platformuserid) {
        //     return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" });
        // }
        
      const getallcourse = await coursemodel.find();
      if(getallcourse.length ===0){
        return res.status(204).json({ "status": 204, "success": true, "message": "No content" })
      }
      return res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "data": getallcourse })

    } catch (error) {
         res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}


export const getTopcourses = async(req,res) =>{
    try {
     
      const getallcourse = await coursemodel.find().sort({_id:-1}).limit(6);
      if(getallcourse.length ===0){
        return res.status(204).json({ "status": 204, "success": true, "message": "No content" })
      }
      return res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "data": getallcourse })

    } catch (error) {
         res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}