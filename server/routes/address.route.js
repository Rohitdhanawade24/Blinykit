import {Router} from 'express'
import auth from '../middleware/authmiddleware.js'
import { admin } from '../middleware/Admin.js'
import { addAddressController, deleteAddresscontroller, getAddressController, updateAddressController } from '../controllers/Address.Controller.js'

const AddressRouter=Router()

AddressRouter.post("/create",auth,addAddressController)
AddressRouter.get("/get",auth,getAddressController)
AddressRouter.put('/update',auth,updateAddressController)
AddressRouter.delete("/disable",auth,deleteAddresscontroller)
export default AddressRouter