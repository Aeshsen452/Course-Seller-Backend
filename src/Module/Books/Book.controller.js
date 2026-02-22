import bookmodel from "./Book.model.js";
import adminmodel from "../Admin/Admin.model.js";


export const addbook = async (req, res) => {
    try {
        const adminid = req.user?._id;
        if (!adminid) {
            return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" });
        }
        const verifyadminid = await adminmodel.findById(adminid);
        if (!verifyadminid) {
            return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" });
        }
        const bookimage = req?.file?.filename;
        if (!req.body) {
            return res.status(400).json({ status: 400, success: false, message: "body should not be empty" })
        }
        const { bookname, bookurl } = req.body;
        if (!bookname || !bookurl) {
            return res.status(400).json({ "status": 400, "success": false, "message": "Atleast one field is required" })
        }

        const obj = {}
        if (bookimage) obj.bookimage = bookimage;
        if (bookname) obj.bookname = bookname;
        if (bookurl) obj.bookurl = bookurl;

        const addbook = new bookmodel(obj);
        await addbook.save();

        return res.status(201).json({ "status": 201, "success": true, "message": "book add successfully" })

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}

export const getallbooks = async (req, res) => {
    try {
        // const platformuserid = req.user?._id;
        // if (!platformuserid) {
        //     return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" });
        // }
        const getallbook = await bookmodel.find();
        if (getallbook.length === 0) {
            return res.status(204).json({ "status": 204, "success": true, "message": "No book" })
        }
        return res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "data": getallbook })

    } catch (error) {
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
        console.log(error)
    }
}