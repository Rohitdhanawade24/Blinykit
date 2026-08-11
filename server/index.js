import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import helmet from 'helmet'
import connectDB from './config/connectDB.js'
import userRouter from './routes/user.route.js'
import categoryRouter from './routes/category.route.js'
import UploadRouter from './routes/Upload.route.js'
import SubCategoryRouter from './routes/SubCategory.route.js'
import ProductRouter from './routes/Product.route.js'
import CartRouter from './routes/cart.route.js'
import AddressRouter from './routes/address.route.js'
import orderRouter from './routes/order.route.js'

const app = express()
app.use(cors({
    credentials:true,
    origin:process.env.FRONTEND_URL
}))

app.use(express.json())
app.use(cookieParser())
app.use(morgan())
app.use(helmet({
    crossOriginEmbedderPolicy:false
}))


const PORT = 8000 || process.env.PORT


app.get("/",(req,res)=>{
   //server to client side
   res.json({
    message:"Server is running"
   })
})

app.use('/api/user',userRouter)
app.use('/api/category',categoryRouter)
app.use('/api/file',UploadRouter)
app.use('/api/subcategory',SubCategoryRouter)
app.use('/api/product',ProductRouter)
app.use('/api/cart',CartRouter)
app.use('/api/address',AddressRouter)
app.use('/api/order',orderRouter)

connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log("server is running",PORT)
    })     
})


