import { Router } from "express";
import { createsupport } from "./support.controller.js";

const SupportRouter = Router();

SupportRouter.post("/getintouch",createsupport)


export default SupportRouter