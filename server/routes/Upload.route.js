import { Router } from "express";
import auth from "../middleware/authmiddleware.js";
import uploadImageController from "../controllers/UploadImage.controller.js";
import upload from "../middleware/multer.js";
const UploadRouter=Router()

UploadRouter.post("/upload",auth,upload.single("image"),uploadImageController)


export default UploadRouter

