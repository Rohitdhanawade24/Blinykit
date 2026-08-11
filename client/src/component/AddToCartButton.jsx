import React from 'react'
import { useGlobalContext } from '../provider/GlobalProvider'
import { useState } from 'react'
import Axios from '../utils/axios'
import SummaryApi from '../common/summaryapi'
import AxiosToastError from '../utils/Axiostoast'
import toast from 'react-hot-toast'
import Loading from './Loading'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";    
const AddToCartButton = ({ data }) => {
    const { fetchCartItem,updateCartItem, deleteCartItem } = useGlobalContext()
    const [loading, setLoading] = useState(false)
    const cartItem = useSelector(state => state.cartItem.cart)
    const [isAvailableCart, setisAvailableCart] = useState(false)

    const [qty,setqty]=useState(0)
    const [cartItemDetails,setCartItemsDetails] = useState()

    // console.log("addtocartbutton", cartItem)
    const HandleAddtoCart = async (e) => {
        e.preventDefault()
        e.stopPropagation()

        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.addTocart,
                data: {
                    productId: data?._id
                }
            })

            const { data: responseData } = response

            if (responseData.success) {
                toast.success(responseData.message)
                if (fetchCartItem) {
                    fetchCartItem()
                }
            }
        }
        catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }

    //checking this item in cart or not

    useEffect(() => {
        const checkingitem = cartItem.some(item => item.productId._id === data._id)
        setisAvailableCart(checkingitem)

        const product=cartItem.find(item=>item.productId._id=== data._id)
        setqty(product?.quantity)
        setCartItemsDetails(product)
    }, [data, cartItem])


    
    const increaseQty = async(e) => {
        e.preventDefault()
        e.stopPropagation()
    
       const response = await updateCartItem(cartItemDetails?._id,qty+1)
        
       if(response.success){
        toast.success("Item added")
       }
    }

    const decreaseQty = async(e) => {
        e.preventDefault()
        e.stopPropagation()
        if(qty === 1){
            deleteCartItem(cartItemDetails?._id)
        }else{
            const response = await updateCartItem(cartItemDetails?._id,qty-1)

            if(response.success){
                toast.success("Item remove")
            }
        }
    }
    return (
        <div  className='w-full max-w-[150px]'>
            {
                isAvailableCart ? (
                    <div className='flex w-full h-full'>
                        <button  onClick={decreaseQty} className='bg-green-600 hover:bg-green-700 text-white flex-1 w-full p-1 rounded flex items-center justify-center'><FaMinus/></button>
                        <p  className='flex-1 w-full font-semibold px-1 flex items-center justify-center'>{qty}</p>
                        <button onClick={increaseQty} className='bg-green-600 hover:bg-green-700 text-white flex-1 w-full p-1 rounded flex items-center justify-center'><FaPlus/></button>
                    </div>
                ) : (
                    <button onClick={HandleAddtoCart} className='bg-green-600 hover:bg-green-700 text-white px-2 lg:px-4 py-1 rounded'>  {loading ? <Loading /> : "Add"}</button>
                )
            }
        </div>
    )
}

export default AddToCartButton