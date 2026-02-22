import { Schema,model } from "mongoose";

const courseSchema = new Schema({

 courseimage:{
    type:String,
 },
 coursename:{
    type:String
 },
 courseprice:{
    type:Number,
    default:150
 },


},{timestamps:true})


const coursemodel = model("course",courseSchema);
export default coursemodel;