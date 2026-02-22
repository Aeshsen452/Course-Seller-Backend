import { Schema,model } from "mongoose";

const adminSchema = new Schema({
 email:{
    type:String,
    require:true,
    unique:true
 },
 password:{
    type:String,
    require:true,
 },

},{timestamps:true})

const adminmodel = model("admin",adminSchema);
export default adminmodel;