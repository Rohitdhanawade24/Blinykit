import successAlert from "../../client/src/utils/successAlert.js";
import productModel from "../models/product.model.js";

export const AddProductController = async (req, res) => {
    try {
        console.log("Received request:", req.body); // Log request data

        const {
            name,
            image = [],
            category = [],
            subCategory = [],
            unit,
            stock,
            price,
            discount,
            description,
            more_details,
        } = req.body;

        // Validate required fields
        if (!name || !image.length || !category.length || !subCategory.length || !unit || !price || !description) {
            return res.status(400).json({
                message: "Enter required fields",
                error: true,
                success: false,
            });
        }

        // Create new product
        const product = new productModel({
            name,
            image,
            category,
            subCategory,
            unit,
            stock,
            price,
            discount,
            description,
            more_details,
        });

        const saveProduct = await product.save();

        return res.status(201).json({
            message: "Product added successfully",
            data: saveProduct,
            error: false,
            success: true, // Fixed `suc` typo
        });

    } catch (error) {
        console.error("Error in AddProductController:", error); // Log error
        res.status(500).json({
            message: error.message || "Internal Server Error",
            success: false,
            error: true,
        });
    }
};

export const getProductController=async(req,res)=>{
    try{
        let {page,limit,search}=req.body
       
        if(!page){
            page=2
        }

        if(!limit){
            limit=10
        }


        const query =search ?{
              $text:{
                $search: search
              }
        }:{}

        const skip=(page-1)*limit

        const[data,totalCount] = await Promise.all([
            productModel.find(query).sort({createdAt:-1}).skip(skip).limit(limit).populate('category subCategory'),
            productModel.countDocuments(query)
        ])
      
        return res.json({
            message:"Product Data",
            error:false,
            success:true ,
            totalCount:totalCount,
            totalNoPage:Math.ceil(totalCount/limit),
            data:data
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

export const getProductByCategory=async(req,res)=>{
     try{

        const{id}=req.body

        if(!id){
            return res.status(400).json({
                message:"Provide Category id",
                error:true,
                success:false
            })
        }

        const product =await productModel.find({
            category:{$in:id}
        }).limit(15)

        return res.json({
            message:"category product list",
            data: product,
            error:false,
            success:true
        })
     }
     catch(error){
        return res.status(500).json({
            message : error.message ||error,
            error:false,
            success:true
        })
     }
}

export const getProductByCategoryandSUbcategory=async(req,res)=>{
    try{

        const{categoryId,subCategoryId,page,limit}=req.body

        if(!categoryId || !subCategoryId){
            return res.status(400).json({
                message:"Provide CategoryId and SubCategoryId",
                success:false,
                error:true
            })
        }

        if(!page){
           page=1
        }

        if(!limit){
            limit=10
        }

        const query={
            category:{$in:categoryId},
            subCategory:{$in:subCategoryId}

        }

        const skip=(page-1)*limit

        const [data,dataCount]=await Promise.all([
            productModel.find(query).sort({createdAt:-1}).skip(skip).limit(limit),
            productModel.countDocuments(query)
            
        ]) 

        return res.json({
            message:"Product list",
            data:data,
            totalCount:dataCount,
            page:page,
            limit:limit,
            success:true,
            error:false 
        })

    }
    catch(error){
        returnres.status(500).json({
            message:error.message ||error,
            error:true,
            success:false
        })
    }
}

export const getProductDetails=async(req,res)=>{
    try{

        const {productId}=req.body

        const product=await productModel.findOne({_id:productId})

        return res.json({
            message:"Product Details",
            data: product,
            success:true,
            error:false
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

export const UpdateProductDetails=async(req,res)=>{
    try{
        
        const{_id}=req.body     
        if(!_id){
            return res.status(400).json({
                message:'Provide product _id',
                error:true,
                success:false   
            })
        }

        const UpdateProduct=await productModel.updateOne({_id:_id},{...req.body})


        return res.json({
            message:"Updated Successfully",
            data:UpdateProduct,
            error:false,
            success:true
        })
    }
    catch(error){
        return res.status(500).json({
            message:error.message || error,
            success:false,
            error:true
        })
    }
}

export const DeleteProduct=async(req,res)=>{
    try{

        const{ _id}=req.body
        if(!_id){
            return res.status(400).json({
                message:"Provide _id",
                error:true,
                success:false
            })
        }

        const DeleteProduct=await productModel.deleteOne({_id:_id})

        return res.json({
            message:"Product Deleted Successfully",
            error:false,
            success:true
        })
    }
    catch(error){
        return res.status(500).json({
            message:error.message,
            error:true,
            success:false
        })
    }
}

//search product
export const searchProduct = async(request,response)=>{
    try {
        let { search, page , limit } = request.body 

        if(!page){
            page = 1
        }
        if(!limit){
            limit  = 10
        }

        const query = search ? {
            $text : {
                $search : search
            }
        } : {}

        const skip = ( page - 1) * limit

        const [data,dataCount] = await Promise.all([
            productModel.find(query).sort({ createdAt  : -1 }).skip(skip).limit(limit).populate('category subCategory'),
            productModel.countDocuments(query)
        ])

        return response.json({
            message : "Product data",
            error : false,
            success : true,
            data : data,
            totalCount :dataCount,
            totalPage : Math.ceil(dataCount/limit),
            page : page,
            limit : limit 
        })


    } catch (error) {
        return response.status(500).json({
            message : error.message || error,
            error : true,
            success : false
        })
    }
}