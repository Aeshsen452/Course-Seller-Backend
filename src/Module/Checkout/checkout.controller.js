import checkoutmodel from "./checkout.model.js";
import usermodel from "../Users/user.model.js";


export const checkout = async (req, res) => {
    try {
        const platformuserid = req?.user?._id;
        if (!platformuserid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" })
        }

        const verifyplatformuser = await usermodel.findById(platformuserid);
        if (!verifyplatformuser) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" });
        }
        if (!req.body) {
            return res.status(400).json({ "status": 400, "success": false, "message": "body is empty" })
        }
        const { courseids } = req.body;
        if (!courseids) {
            return res.status(400).json({ "status": 400, "success": false, "message": "course id is missing" })
        }
        const createcheckout = new checkoutmodel({
            checkoutuserid:platformuserid,
            courseid:courseids
        })
        await createcheckout.save();
        res.status(201).json({ "status": 201, "success": true, "message": "successfully add to cart "});

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error);
    }
}


export const getallcheckout = async (req, res) => {
    try {
        const platformuserid = req?.user?._id;
        if (!platformuserid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" })
        }

        const verifyplatformuser = await usermodel.findById(platformuserid) ;
        if (!verifyplatformuser) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" });
        }
        const getallcheckout = await checkoutmodel.find({checkoutuserid:platformuserid}).sort({_id:-1});
        if(getallcheckout.length ===0){
            return res.status(204).json({ "status": 204, "success": true, "message": "No checkout" });
        }
        if(getallcheckout.length >1){
        const getlatestcheckoutid = getallcheckout[0]._id;
        await checkoutmodel.deleteMany({checkoutuserid:platformuserid,_id:{$ne:getlatestcheckoutid}},{new:true});
         return res.status(200).json({"status": 200, "success": true, "message": "Request successful", 
            "data":[getallcheckout[0]]  });
        }
       res.status(200).json({"status": 200, "success": true, "message": "Request successful", "data":getallcheckout  })
    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error);
    }
}