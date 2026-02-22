import { Schema,model } from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema({
 email:{
    type:String,
    require:true,
    unique:true
 },
 password:{
    type:String,
    require:true,
 },
 firstname:{
    type:String
 },
 lastname:{
    type:String
 },
 city:{
    type:String
 },
 Country:{
    type:String
 },
 Status:{
   type:String,
   default:"Active",
   enum:["Active","Inactive"]
 },
OTP:{
   type:Number,
   default:0
},
OTP_Created:{
   type:Date
},
profileimage:{
   type:String
},
platformtype:{
   type:String,
   enum:["user","institute"]
} 

},{timestamps:true})

userSchema.pre("save", async function (next) {
   this.password = await bcrypt.hash(this.password, 10);
   next();
})
const usermodel = model("user",userSchema);
export default usermodel;