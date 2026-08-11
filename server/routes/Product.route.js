import {Router} from 'express'
import auth from '../middleware/authmiddleware.js'
import { admin } from '../middleware/Admin.js'
import { AddProductController, DeleteProduct, getProductByCategory, getProductByCategoryandSUbcategory, getProductController, getProductDetails, searchProduct, UpdateProductDetails } from '../controllers/Product.controller.js'


const ProductRouter=Router()
ProductRouter.post("/add-product",auth,AddProductController)
ProductRouter.post("/get-product",getProductController)
ProductRouter.post("/get-product-by-category",getProductByCategory)
ProductRouter.post('/get-product-by-category-and-subcategory',getProductByCategoryandSUbcategory)
ProductRouter.post('/get-product-details',getProductDetails)

//update product
ProductRouter.put('/update-product-details',auth,admin,UpdateProductDetails)

ProductRouter.delete('/delete-product',auth,admin,DeleteProduct)


//search product 
ProductRouter.post('/search-product',searchProduct)
export default ProductRouter



