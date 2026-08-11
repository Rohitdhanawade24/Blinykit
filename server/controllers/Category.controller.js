import categoryModel from "../models/category.model.js"
import subCategoryModel from "../models/subCategory.model.js"
import productModel from "../models/product.model.js"
 export const AddCategoryController=async(req,res)=>{
try{
   
    const {name,image}=req.body

    if(!name || !image){
        return res.status(400).json({
            message:"Enter required fields",
            error:true,
            success:false
        })
    }

    const addCategory= categoryModel({
        name,
        image
    })

    const saveCategory = await addCategory.save()

       if(! saveCategory){
        return  res.status(500).json({
            message:"Not Created",
            error:false,
            success:true
        })
       }

    return res.json({
        message:"Category Added",
        data:saveCategory,
        success:true,
        error:false
    })
}
catch(error){
    return res.status(500).json({
        message:error.message || error,
        error:true,
        success:false
    })    
}
}

export const getCategoryController=async(req,res)=>{
    try{

        const data=await  categoryModel.find().sort({createdAt:-1})

        return res.json({
            data:data,
            error:false,
            success:true
        })

    }
    catch(error){
        return res.status(500).json({
            message:error.message||error,
            error:true,
            success:false
        })

    }
}

export const UpdateCategoryController=async(req,res)=>{
    try{
         const {_id,name,image }=req.body

         const update=await categoryModel.updateOne({
            _id:_id
         },{
            name,
            image
         })

         return res.json({
            message:"Category Updated Successfully",
            success:true,
            error:false,
            data:update
         })
    }
    catch(error){
            return res.status(500).json({
                message:error.message ||error,
                error:true,
                success:false
            })
    }
}

export const deleteCategoryController=async(req,res)=>{
    try{

        const {_id}=req.body

        const checkSubCategory=await subCategoryModel.find({
            category:{
                "$in":[_id]
            }
        }).countDocuments()

        const checkProduct=await productModel.find({
            category:{
                "$in":[_id]
            }
        }).countDocuments()
 
        if(checkSubCategory>0 || checkProduct>0){
            return res.status(400).json({
                message:"Category is already used cannot be deleted",
                error:true,
                success:false
            })
        }

        const deleteCategory=await categoryModel.deleteOne({_id:_id})
        return res.json({
            message:"Category deleted Successfully",
            data:deleteCategory,
            error:false,
            success:true

        })
    }
    catch(error){
      return res.status(500).json({
        message:error.message ||error,
        success:false,
        error:true
      })
    }
}