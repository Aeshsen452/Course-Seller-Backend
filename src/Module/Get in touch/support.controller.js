import supportmodel from "./support.model.js";
import nodemailer from "nodemailer"


export const createsupport = async (req, res) => {
    try {
        const { name, email, phonenumber, message } = req.body;
        if (!name || !email || !phonenumber || !message) {
            return res.status(404).json({ "status": 404, "success": false, "message": "All fileds are required" });
        }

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
          body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            color: #333;
            margin: 0;
            padding: 0;
          }
          .email-container {
            background-color: #ffffff;
            padding: 20px;
            border-radius: 8px;
            max-width: 900px;
            margin: 40px auto;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
          }
          .message {
            font-size: 16px;
            color: #555;
            line-height: 1.5;
          }
          a {
            color: #00aaff;
            text-decoration: none;
          }
          a:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <div class="email-container">
          <h2>New Action Notification on Kitehawk</h2>
          <p>Hello Support Team,</p>
          <p class="message">
            A new action has been performed by the user <strong>${name}</strong> 
            (Email: <a href="mailto:${email}">${email}</a>).
          </p>
          <p class="message">
            Action Details: <strong>${message}</strong> 
          </p>
          <p class="message">
            Please review this action if necessary. For further assistance, contact the user directly.
          </p>
          <p class="message" style="margin-top:30px; font-size:14px; color:#888;">
            &copy; ${new Date().getFullYear()} Kitehawk. All rights reserved.
          </p>
        </div>
      </body>
    </html>
           `,
        };

        await transporter.sendMail(mailOptions);
        const createsupport = new supportmodel({
            username: name,
            useremail: email,
            userphonenumber: phonenumber,
            usermessage: message
        })

        await createsupport.save();
        res.status(201).json({ "status": 201, "success": true, "message": "support saved successfully" })

    } catch (error) {
        console.log(error);
        res.status(500).json({ "status": 500, "success": false, "message": "Internal server error" });
    }
}