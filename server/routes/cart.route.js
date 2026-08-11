import {Router} from 'express'
import auth from '../middleware/authmiddleware.js'
import { admin } from '../middleware/Admin.js'
import { addToCartItemController, deleteCartItemController, getCartItemController, UpdateCartItemController } from '../controllers/Cart.controller.js'

const CartRouter=Router()
CartRouter.post("/create-cart",auth,addToCartItemController)
CartRouter.get("/get",auth,getCartItemController)
CartRouter.put("/update-qty",auth,UpdateCartItemController)
CartRouter.delete("/delete-cart-item",auth,deleteCartItemController)
export default CartRouter