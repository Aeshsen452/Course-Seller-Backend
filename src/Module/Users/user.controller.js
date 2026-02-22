import usermodel from "./user.model.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt";



export const Signup = async (req, res) => {
   try {

      const { firstname, lastname, city, Country, email, password, type } = req.body;

      if (!firstname || !email || !lastname || !password || !city || !Country || !type) {
         return res.status(400).json({ "status": 400, "success": false, "message": "All fields are required" });
      }

      const verifyemail = await usermodel.findOne({ email });

      if (verifyemail) {
         return res.status(409).send("Email is Already in use");
      }


      const createUser = new usermodel({
         firstname,
         lastname,
         city,
         Country,
         email,
         password,
         platformtype: type
      })

      await createUser.save();


      res.status(200).json({ "status": 200, "success": true, "message": "User created Successfully" })

   } catch (error) {
      console.log("error come in controller/user.controller/Signup" + error);
      res.status(500).send("Internal Error");
   }
}

export const Login = async (req, res) => {
   try {
      const { email, password } = req.body;
      if (!email || !password) {
         return res.status(400).json({ "status": 400, "success": false, "message": "Bad request" })
      }

      const verify_platformuser_credential = await usermodel.findOne({ email });

      if (!verify_platformuser_credential) {
         return res.status(403).json({ "status": 403, "success": false, "message": "Forbidden" })
      }

      if (verify_platformuser_credential.Status === "Inactive") {
         return res.status(401).json({ "status": 401, "success": false, "message": "inactive user" })
      }
      const dbpass = verify_platformuser_credential.password;
      const checkpass = await bcrypt.compare(password, dbpass);
      if (!checkpass) {
         return res.status(400).json({ "status": 400, "success": false, "message": "invalid password" })
      }

      const payload = verify_platformuser_credential.toObject();
      delete payload.password;
      delete payload.profileimage;
      delete payload.OTP_Created;
      delete payload.OTP;
      delete payload.Status;
      delete payload.Country;
      delete payload.city;
      delete payload.lastname;
      delete payload.firstname;

      const token = jwt.sign(payload, process.env.SECREATE_KEY, { expiresIn: "7d" });

      return res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "token": token });

   } catch (error) {
      res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
      console.log(error);
   }
}


export const updateprofile = async (req, res) => {
   try {
      const platformuserid = req?.user?._id;
      if (!platformuserid) {
         return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" })
      }

      const verifyplatformuser = await usermodel.findById(platformuserid);
      if (!verifyplatformuser) {
         return res.status(404).json({ "status": 404, "success": false, "message": "Resource not found" })
      }

      const profileimage = req.file?.filename;

      const { email, firstname, lastname, city, Country } = req.body
      if (!email && !firstname && !lastname && !city && !Country && !profileimage) {
         return res.status(404).json({ "status": 404, "success": false, "message": "Atleast one field is required to update" });
      }

      const obj = {};
      if (email) obj.email = email
      if (firstname) obj.firstname = firstname
      if (lastname) obj.lastname = lastname
      if (city) obj.city = city
      if (Country) obj.Country = Country
      if (profileimage) obj.profileimage = profileimage

      await usermodel.findByIdAndUpdate(platformuserid, obj, { new: true });
      return res.status(201).json({ "status": 201, "success": true, "message": "profile updated successfully" })


   } catch (error) {
      res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
      console.log(error);
   }
}

export const getuserandinstitueinfo = async (req, res) => {
   try {
      const platformuserid = req?.user?._id;
      if (!platformuserid) {
         return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" })
      }

      const verifyplatformuser = await usermodel.findById(platformuserid, { email: 1, firstname: 1, lastname: 1, city: 1, Country: 1, profileimage: 1 });

      if (!verifyplatformuser) {
         return res.status(403).json({ "status": 403, "success": false, "message": "forbidden" });
      }

      res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "data": verifyplatformuser })

   } catch (error) {
      res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
      console.log(error);
   }
}

export const changepassword = async (req, res) => {
   try {
      const platformuserid = req?.user?._id;
      if (!platformuserid) {
         return res.status(401).json({ "status": 401, "success": false, "message": "Unauthorized access" })
      }

      const verifyplatformuser = await usermodel.findById(platformuserid)

      if (!verifyplatformuser) {
         return res.status(403).json({ "status": 403, "success": false, "message": "forbidden" });
      }


      if (!req.body) {
         return res.status(404).json({ "status": 403, "success": false, "message": "empty body" });
      }
      const { password } = req.body;
      if (!password) {
         return res.status(404).json({ "status": 403, "success": false, "message": "Forbidden" })
      }
      const securepass = await bcrypt.hash(password, 10);

      await usermodel.findByIdAndUpdate(platformuserid, { password: securepass }, { new: true });
      return res.status(201).json({ "status": 201, "success": true, "message": "password change successfully" })

   } catch (error) {
      res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
      console.log(error);
   }
}

