import { Schema,model } from "mongoose";

const BookSchema = new Schema({

 bookimage:{
    type:String,
 },
 bookname:{
    type:String
 },
 bookurl:{
    type:String
 },


},{timestamps:true})


const bookmodel = model("Book",BookSchema);
export default bookmodel;