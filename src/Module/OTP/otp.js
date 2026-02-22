
import checkTimeDifference from "../../utils/Timediffernce.js";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import usermodel from "../Users/user.model.js";




export const generateOtp = async (req, res) => {
  try {

    const email = req.body.email;

    if (!email) {
      req.status(404).send("Not Found");
    }

    const platformuser = await usermodel.findOne({ email }) ;

    if (!platformuser) {
      return res.status(404).send("email not found please signup");
    }
    const OTP = Math.floor(10000 + Math.random() * 90000);

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.Mail_Email,
        pass: process.env.Mail_App_Password
      }
    });

    transporter.verify((error, success) => {
      if (error) {
        console.log("SMTP connection failed:", error);
      } else {
        console.log("SMTP connection successful:", success);
      }
    });

    const mailOptions = {
      from: process.env.Mail_Email,
      to: email,
      subject: "Your OTP Code for Lumex User Account - Secure Your Account",
      html: `
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; background-color: #f4f4f4; color: #333; }
              .email-container { background-color: #ffffff; padding: 20px; border-radius: 8px; max-width: 900px; margin: 0 auto; }
              .otp-code { font-size: 36px; font-weight: bold; color: #00aaff; text-align: center; }
              .message { font-size: 16px; color: #555; line-height: 1.5; }
            </style>
          </head>
          <body>
            <div class="email-container">
              <h2>OTP Verification for Your Kite hawk User Account</h2>
              <p>Hello ${platformuser.firstname},</p>
              <p>Thank you for being a part of Lumex! To verify your identity, please use the One-Time Password (OTP) below:</p>
              <div class="otp-code">${OTP}</div>
              <p>This OTP is valid for <strong>10 minutes</strong>. If you did not request this OTP, please ignore this email. Your account remains secure.</p>
              <p>If you have any questions, feel free to contact us at <a href="Info@Pairup.Com">support@Lumex.com</a>.</p>
            </div>
          </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);

    platformuser.OTP = OTP;
    platformuser.OTP_Created = Date.now();

    await platformuser.save();

    return res.status(200).send(`Otp sent to ${email} successfully`);


  } catch (error) {
    console.log(error);
    res.status(500).send("Internal Error");

  }


}


export const verifyOtp = async (req, res) => {
  try {
    const { email, OTP } = req.body;

    if (!email || !OTP) {
      return res.status(400).send("Bad Request");
    }
    const verifyplatformuser = await usermodel.findOne({ email });

    if (!verifyplatformuser) {
      return res.status(404).send("email Not Found");
    }

    const Todaydate = new Date();

    const otpRequestDate = verifyplatformuser.OTP_Created;

    const otpResult = checkTimeDifference(otpRequestDate, Todaydate);

    if (!(otpResult === "Valid_Otp")) {
      return res.status(400).json({
        message: "OTP Expired please generate Another OTP"
      })
    }
    const OtpSavedUser = verifyplatformuser.OTP;
    
    if (OtpSavedUser !== Number(OTP)) {
      return res.status(400).send("invalid OTP");
    }

    verifyplatformuser.OTP = 0;
    verifyplatformuser.OTP_Created = null;

    verifyplatformuser.save();
    const payload = verifyplatformuser.toObject();
    delete payload.password;
    const token = jwt.sign(payload, process.env.SECREATE_KEY);
    res.status(200).json({ "status": 200, "success": true, "message": "Request successful", "data": { token } });



  } catch (error) {
    console.log("error at Controller/OTP.controller.js" + error);
    res.status(500).send("Internal Error");
  }
}

