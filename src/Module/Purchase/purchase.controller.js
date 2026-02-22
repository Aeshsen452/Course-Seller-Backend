import usermodel from "../Users/user.model.js";
import purchasemodel from "./purchase.model.js";
import crypto from "crypto";

// export const purchasecourse = async (req, res) => {
//     try {
//         const platformuserid = req?.user?._id;
//         if (!platformuserid) {
//             return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" })
//         }

//         const verifyplatformuser = await usermodel.findById(platformuserid);
//         if (!verifyplatformuser) {
//             return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" });
//         }
//         if (!req.body) {
//             return res.status(400).json({ "status": 400, "success": false, "message": "body is empty" })
//         }
//         const { courseids, PlanName, TotalPurchaseAmount,discount } = req.body;
       
//         const platformusertype = verifyplatformuser.platformtype;
//         if (!TotalPurchaseAmount || !PlanName ||!discount) {
//             return res.status(400).json({ "status": 400, "success": false, "message": "course id is missing" })
//         }


//         const expirydate = new Date();
//         const expire = new Date(expirydate.setMonth(expirydate.getMonth() + 6))

//          const tokenid = crypto.randomBytes(10).toString("hex")+ Date.now();
//          courseids.forEach(async (element) => {
//             const data = new purchasemodel({
//                 purchaseuserType: platformusertype,
//                 purchaseuserid: platformuserid,
//                 courseid: element,
//                 PlanName,
//                 TotalPurchaseAmount,
//                 ExpiryDate: expire,
//                 tokenid,
//                 discount:Number(discount)
//             })

//             await data.save()
//         });

//         res.status(201).json({ "status": 201, "success": true, "message": "Course purchase successfully" })

//     } catch (error) {
//         res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
//         console.log(error);
//     }
// }


export const purchasecourse = async (req, res) => {
  try {
    const platformuserid = req?.user?._id;
    if (!platformuserid) {
      return res.status(401).json({
        status: 401,
        success: false,
        message: "Unauthorized access"
      });
    }

    const verifyplatformuser = await usermodel.findById(platformuserid);
    if (!verifyplatformuser) {
      return res.status(403).json({
        status: 403,
        success: false,
        message: "Forbidden"
      });
    }

    const { courseids, PlanName, TotalPurchaseAmount, discount } = req.body || {};

    if (!courseids || courseids.length === 0) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Course IDs are required"
      });
    }

    if (!PlanName) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "PlanName is required"
      });
    }

    if (!TotalPurchaseAmount) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "TotalPurchaseAmount is required"
      });
    }

    if (discount === undefined || discount === null) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Discount is required"
      });
    }

    const platformusertype = verifyplatformuser.platformtype;

    const expireDate = new Date();
    expireDate.setMonth(expireDate.getMonth() + 6);

    const tokenid = crypto.randomBytes(10).toString("hex") + Date.now();

    // Use for...of with await to ensure DB operations complete
    for (const courseid of courseids) {
      const purchase = new purchasemodel({
        purchaseuserType: platformusertype,
        purchaseuserid: platformuserid,
        courseid,
        PlanName,
        TotalPurchaseAmount,
        ExpiryDate: expireDate,
        tokenid,
        discount: Number(discount)
      });
      await purchase.save();
    }

    res.status(201).json({
      status: 201,
      success: true,
      message: "Courses purchased successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal server error"
    });
  }
};

export const getallpurchasecourse = async (req, res) => {
    try {
        const platformuserid = req?.user?._id;
        if (!platformuserid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" })
        }

        const verifyplatformuser = await usermodel.findById(platformuserid);
        if (!verifyplatformuser) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" });
        }

        const getallpurchasescourse = await purchasemodel.find({ purchaseuserid: platformuserid })
            .populate({ path: "courseid", select: "courseprice coursename" })
        if (getallpurchasescourse.length === 0) {
            return res.status(204).json({ "status": 204, "success": true, "message": "No purchase history" })
        }
        res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "data": getallpurchasescourse })

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error);
    }
} 