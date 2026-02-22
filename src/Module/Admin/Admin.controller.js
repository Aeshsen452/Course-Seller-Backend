import adminmodel from "./Admin.model.js";
import jwt from "jsonwebtoken"
import usermodel from "../Users/user.model.js";
import purchasemodel from "../Purchase/purchase.model.js";

export const AdminLogin = async (req, res) => {
    try {

        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ "status": 400, "success": false, "message": "Fields are missing" });
        }

        const checkcrediantials = await adminmodel.findOne({ email: email });
        if (!checkcrediantials) {
            return res.status(400).json({ "status": 400, "success": false, "message": "email not found" });
        }

        const adminpass = checkcrediantials.password;
        if (adminpass !== password) {
            return res.status(400).json({ "status": 400, "success": false, "message": "password invalid" });
        }
        const payload = checkcrediantials.toObject();
        delete payload.password;

        const token = jwt.sign(payload, process.env.SECREATE_KEY, { expiresIn: "7d" });

        return res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "token": token });


    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}

export const createAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ "status": 400, "success": false, "message": "Bad request" })
        }

        const createAdmin = new adminmodel({
            email, password
        })
        await createAdmin.save();
        return res.status(201).json({ "status": 201, "success": true, "message": "Admin Created Successfully" });

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error);
    }
}

export const updateadminprofile = async (req, res) => {
    try {
        const adminid = req.user?._id;
        if (!adminid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" })
        }
        const verifyadminid = await adminmodel.findById(adminid);
        if (!verifyadminid) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" })
        }
        const { email, password } = req.body;

        if (!email && !password) {
            return res.status(400).json({ "status": 400, "success": false, "message": "Atleast one field is required to update" })
        }

        const obj = {};
        if (email) obj.email = email
        if (password) obj.password = password


        await adminmodel.findByIdAndUpdate(adminid, obj, { new: true });
        return res.status(201).json({ "status": 201, "success": true, "message": "profile updated successfully" })


    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}

export const getallusers = async (req, res) => {
    try {
        const adminid = req.user?._id;
        if (!adminid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" })
        }
        const verifyadminid = await adminmodel.findById(adminid);
        if (!verifyadminid) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" })
        }
        const alluser = await usermodel.find({ platformtype: { $eq: "user" } });
        if (alluser.length === 0) {
            return res.status(204).json({ "status": 204, "success": true, "message": "no user found" })
        }

        return res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "data": alluser });

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}

export const updateuserstatus = async (req, res) => {
    try {
        const adminid = req.user?._id;
        if (!adminid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" });
        }
        const verifyadminid = await adminmodel.findById(adminid);
        if (!verifyadminid) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" });
        }
        const { userid } = req.params;
        const { Status } = req.body
        if (!userid) {
            return res.status(400).json({ "status": 400, "success": false, "message": "user id is missing" });
        }

        await usermodel.findByIdAndUpdate(userid, { Status }, { new: true });
        res.status(201).json({ "status": 201, "success": true, "message": "user status updated successfully" })

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}


export const getallinstitute = async (req, res) => {
    try {
        const adminid = req.user?._id;
        if (!adminid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" })
        }
        const verifyadminid = await adminmodel.findById(adminid);
        if (!verifyadminid) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" })
        }
        const allinstitute = await usermodel.find({ platformtype: { $eq: "institute" } });
        if (allinstitute.length === 0) {
            return res.status(204).json({ "status": 204, "success": true, "message": "no user found" })
        }

        return res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "data": allinstitute });

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}



export const getdashboarddata = async (req, res) => {
    try {
        const adminid = req.user?._id;
        if (!adminid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" });
        }
        const verifyadminid = await adminmodel.findById(adminid);
        if (!verifyadminid) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" });
        }

        const getallusers = await usermodel.countDocuments({ Status: { $eq: "Active" }, platformtype: { $eq: "user" } });
        const getallinstitute = await usermodel.countDocuments({ Status: { $eq: "Active" }, platformtype: { $eq: "institute" } });
        const getallactiveplans = await purchasemodel.countDocuments({ Status: { $eq: "Active" } });

        const gettotalrevenue = await purchasemodel.find({}, {})
            .populate({ path: "courseid", select: "courseprice -_id" })

        const uniqueItems = gettotalrevenue.filter(
            (item, index, self) =>
                index === self.findIndex((t) => t.tokenid === item.tokenid)
        );

        const totalrevenue = uniqueItems.reduce((acc, curr) => {
            return acc + Number(curr.TotalPurchaseAmount);
        }, 0);

        const obj = {
            TotalUser: getallusers,
            Totalinstitute: getallinstitute,
            TotalActivePlan: getallactiveplans,
            TotalRevenue: totalrevenue,
        }

        res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "data": obj })


    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}

export const updateplanstatus = async (req, res) => {
    try {
        const adminid = req.user?._id;
        if (!adminid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" });
        }
        const verifyadminid = await adminmodel.findById(adminid);
        if (!verifyadminid) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" });
        }
        const { purchaseid } = req.params;
        const { Status } = req.body
        if (!purchaseid || !Status) {
            return res.status(403).json({ "status": 400, "success": false, "message": "userid is missing" });
        }
     
         await purchasemodel.updateMany({ tokenid:purchaseid}, { Status }, { new: true });

        return res.status(201).json({ "status": 201, "success": true, "message": "status updated successfully" })

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}


export const getrevenue = async (req, res) => {
    try {
        const adminid = req.user?._id;
        if (!adminid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" });
        }
        const verifyadminid = await adminmodel.findById(adminid);
        if (!verifyadminid) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" });
        }
        const getallrevenue = await purchasemodel.find({}).populate({ path: "purchaseuserid", select: "firstname lastname" });

        if (getallrevenue.length === 0) {
            return res.status(204).json({ "status": 204, "success": true, "message": "No content" })
        }

         const uniqueItems = getallrevenue.filter(
            (item, index, self) =>
                index === self.findIndex((t) => t.tokenid === item.tokenid)
        );

        return res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "data": uniqueItems })

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}

export const getcoursepurchasedetails = async (req,res) =>{
     try {
        const adminid = req.user?._id;
        if (!adminid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" });
        }
        const verifyadminid = await adminmodel.findById(adminid);
        if (!verifyadminid) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" });
        }
         const { tokenid } = req.params;
        if (!tokenid ) {
            return res.status(403).json({ "status": 400, "success": false, "message": "tokenid is missing" });
        }
        const getallrevenue = await purchasemodel.find({tokenid}).populate({ path: "purchaseuserid", select: "firstname lastname" }).populate({path: "courseid", select: ""});

        if (getallrevenue.length === 0) {
            return res.status(204).json({ "status": 204, "success": true, "message": "No content" })
        }
        return res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "data": getallrevenue })

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}
export const updatecoursestatus = async (req,res) =>{
     try {
        const adminid = req.user?._id;
        if (!adminid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" });
        }
        const verifyadminid = await adminmodel.findById(adminid);
        if (!verifyadminid) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" });
        }
         const { purchaseid } = req.params;
          const { Status } = req.body
        if (!purchaseid ) {
            return res.status(403).json({ "status": 400, "success": false, "message": "purchaseid is missing" });
        }
        if (!Status ) {
            return res.status(403).json({ "status": 400, "success": false, "message": "Status is required" });
        }
        
        await purchasemodel.findByIdAndUpdate(purchaseid,{Status},{new:true});
       
        return res.status(201).json({ "status": 201, "success": true, "message": "status update successful" })

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}