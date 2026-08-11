import mongoose from "mongoose";

const Schema=mongoose.Schema;

const subCategorySchema= new Schema({
    name:{
        type:String,
        default:""
    },
    image:{
        type:String,
        default:[]
    },
    category:[
      { 
      type:mongoose.Schema.ObjectId,
      ref:"category"
      }
    ],
},{
    timestamps:true
}) 

export default mongoose.model("subCategory",subCategorySchema)