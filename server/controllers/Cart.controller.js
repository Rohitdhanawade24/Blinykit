import cartProductModel from '../models/cartproduct.model.js';
import userModel from "../models/user.model.js";

export const addToCartItemController = async (request, response) => {
    try {
        const userId = request.userId;
        const { productId } = request.body;

        if (!productId) {
            return response.status(400).json({
                message: "Provide productId",
                error: true,
                success: false
            });
        }

        const checkItemCart = await cartProductModel.findOne({
            userId: userId,
            productId: productId
        });

        if (checkItemCart) {
            return response.status(400).json({
                message: "Item already in cart",
                error: true,
                success: false
            });
        }

        const cartItem = new cartProductModel({
            quantity: 1,
            userId: userId,
            productId: productId
        });

        const save = await cartItem.save();

        await userModel.updateOne(
            { _id: userId },
            { $push: { shopping_cart: productId } }
        );

        return response.json({
            data: save,
            message: "Item added successfully",
            error: false,
            success: true
        });

    } catch (error) {
        console.error("Add to Cart Error:", error);
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        });
    }
};

export const getCartItemController = async (req, res) => {
    try {
        const userId = req.userId;

        console.log("Fetching Cart for User:", userId);

        if (!userId) {
            return res.status(400).json({
                message: "User ID is required",
                error: true,
                success: false
            });
        }

        const cartItems = await cartProductModel
            .find({ userId: userId })
            .populate("productId"); // Ensure productId is a valid reference in schema

        console.log("Cart Items Fetched:", cartItems);

        if (!cartItems.length) {
            return res.status(404).json({
                message: "No cart items found",
                error: true,
                success: false
            });
        }

        return res.json({
            data: cartItems,
            error: false,
            success: true
        });

    } catch (error) {
        console.error("Error Fetching Cart Items:", error);
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        });
    }
};


export const UpdateCartItemController=async(req,res)=>{
    try{

        const userId=req.userId

        const {_id,qty}=req.body

        if(!_id || !qty){
          return res.status(400).json({
            message:"Provide _id,qty",
            error:true,
            success:false
          })
        }
        const UpdateCartitem=await cartProductModel.updateOne({
            _id:_id
        },{
            quantity:qty
        })

        return res.json({
            message:"Item Added",
            success:true,
            error:false,
            data:UpdateCartitem
        })
    }
    catch(error){
        return res.status(500).json({
            message:error,
            error:true,
            success:false
        })
    }
}

export const deleteCartItemController=async(req,res)=>{
    try{

       const userId=req.userId
       const{_id}=req.body

       if(!_id){
        return res.status(400).json({
            message:"Provide _id",
            error:true,
            success:false
        })
       }

       const deleteCartItem  = await  cartProductModel.deleteOne({_id : _id,userId :userId })

      return res.json({
        message : "Item removed",
        error : false,
        success : true,
        data : deleteCartItem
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