import {generateOtp,verifyOtp} from "./otp.js"
import { Router } from "express"

const otprouter = Router();

otprouter.post("/forgot-password",generateOtp);
otprouter.post("/verify/verify-otp",verifyOtp);

export default otprouter;