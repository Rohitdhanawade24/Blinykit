import {Router} from 'express'
import auth from '../middleware/authmiddleware.js'
import { AddCategoryController, deleteCategoryController, getCategoryController, UpdateCategoryController } from '../controllers/Category.controller.js'

const categoryRouter=Router()

categoryRouter.post("/add-category",auth,AddCategoryController)
categoryRouter.get("/get-category",getCategoryController)
categoryRouter.put("/update-category",auth,UpdateCategoryController)
categoryRouter.delete("/delete-category",auth,deleteCategoryController)

export default categoryRouter