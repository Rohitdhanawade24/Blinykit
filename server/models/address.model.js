import mongoose from "mongoose";

const Schema =mongoose.Schema;
const AddressSchema = new Schema({
    address_line:{
        type:String,
        default:""
    },
    city:{
        type:String,
        default:""
    },
    state:{
        type:String,
        default:null
    },
    pincode:{
        type:String,
    },
    country:{
        type:String
    },
    mobile:{
        type:Number,
        default:null
    },
    status:{
        type:Boolean,
        default:true
    },userId:{
        type:mongoose.Schema.ObjectId,
        default:""
    }
},{
    timestamps:true
})

export default mongoose.model('address',AddressSchema)