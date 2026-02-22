import { Schema, model } from "mongoose";

const checkoutSchema = new Schema({
    checkoutuserid: {
        type: Schema.Types.ObjectId,
        ref: "user"
    },
    courseid:[{
        type: Schema.Types.ObjectId,
        ref: "course"
    }],

}, { timestamps: true })


const checkoutmodel = model("checkout", checkoutSchema);
export default checkoutmodel;