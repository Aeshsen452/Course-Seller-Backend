import { Schema, model } from "mongoose";

const purchaseSchema = new Schema({

    purchaseuserid: {
        type: Schema.Types.ObjectId,
        ref: "user"
    },
    tokenid: {
        type: String
    },
    courseid: {
        type: Schema.Types.ObjectId,
        ref: "course"
    },
    Status: {
        type: String,
        default: "Active"
    },
    PlanName: {
        type: String
    },
    TotalPurchaseAmount: {
        type: String
    },
    ExpiryDate: {
        type: Date
    },
    discount: {
        type: Number,
        default: 0
    }
}, { timestamps: true })


const purchasemodel = model("puchase", purchaseSchema);
export default purchasemodel;