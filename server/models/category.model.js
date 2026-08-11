import mongoose from "mongoose";

const Schema = mongoose.Schema;
const categorySchema = new Schema({
        name:{
            type:String,
            default:""
        },
        image:{
            type:String,
            default:""
        }
},{
timestamps:true
})


export default mongoose.model("category",categorySchema);
