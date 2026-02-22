import { Schema,model } from "mongoose";

const supportSchema = new Schema({

 username:{
    type:String,
 },
 useremail:{
    type:String
 },
 userphonenumber:{
    type:String
 },
 usermessage:{
    type:String
 }


},{timestamps:true})


const supportmodel = model("support",supportSchema);
export default supportmodel;