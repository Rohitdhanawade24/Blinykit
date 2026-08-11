import { createContext, useContext } from "react";
import { useDispatch } from "react-redux";
import { handleAddItemCart } from "../store/cartProduct";
import { useEffect } from "react";
import Axios from "../utils/axios";
import SummaryApi from "../common/summaryapi";
import { useSelector } from "react-redux";
import AxiosToastError from "../utils/Axiostoast";
import toast from "react-hot-toast";
import { useState } from "react";
import { pricewithDiscount } from '../utils/pricewithdiscount'  
import { handleAddAddress } from "../store/addressSlice";
import { setOrder } from "../store/orderSlice";
export const GlobalContext = createContext(null)

export const useGlobalContext = () => useContext(GlobalContext)

const GlobalProvider = ({ children }) => {
    const dispatch = useDispatch()
    const [totalPrice, setTotalPrice] = useState(0)
    const [notDiscountTotalPrice,setNotDiscountTotalPrice] = useState(0)
    const [totalQty, setTotalQty] = useState(0)
    const cartItem=useSelector(state=>state.cartItem.cart)
    const user=useSelector(state=>state.user)

    const fetchCartItem = async () => {
        try {
            console.log("Fetching Cart Items...");

            const response = await Axios({
                ...SummaryApi.getCartItem,
            });

            if (!response || !response.data) {
                console.error("No response received from API");
                return;
            }


            const { data: responseData } = response;

            if (responseData?.success) {
                dispatch(handleAddItemCart(responseData.data))
                console.log
            }
        } catch (error) {
            console.error("Fetch Cart Error:", error?.response?.data || error);
        }
    }

    const updateCartItem = async (id, qty) => {
        try {

            const response = await Axios({
                ...SummaryApi.UpdateCartItemQty,
                data: {
                    _id: id,
                    qty: qty
                }
            })

            const { data: responseData } = response

            if (responseData.success) {
                // toast.success(responseData.message)
                fetchCartItem()
                return responseData 
            }
        }
        catch (error) {
            AxiosToastError(error)
            return error
        }
    }
    const deleteCartItem = async (cartId) => {
        try {
            const response = await Axios({
                ...SummaryApi.deleteCartItem,
                data: { _id: cartId }
            });
    
            const { data: responseData } = response;
    
            if (responseData.success) {
                toast.success(responseData.message);
    
                // 🔥 Update Redux state immediately to remove the item
                dispatch(handleAddItemCart(cartItem.filter(item => item._id !== cartId)));
    
                // 🔥 Fetch updated cart from backend
                fetchCartItem();
            }
        } catch (error) {
            AxiosToastError(error);
        }
    };
    

    useEffect(() => {
        fetchCartItem()
    }, [])

    useEffect(() => {
        const qty = cartItem.reduce((preve, curr) => {
            return preve + curr.quantity
        }, 0)
        setTotalQty(qty)

        const tPrice = cartItem.reduce((preve, curr) => {

            const priceAfterDiscount = pricewithDiscount(curr?.productId?.price,curr?.productId?.discount)
            return preve + (priceAfterDiscount * curr.quantity)
        }, 0)
        setTotalPrice(tPrice)

        const notDiscountPrice = cartItem.reduce((preve,curr)=>{
            return preve + (curr?.productId?.price * curr.quantity)
          },0)
          setNotDiscountTotalPrice(notDiscountPrice)
    }, [cartItem])


    const handleLogout=()=>{
        localStorage.clear()
        dispatch(handleAddItemCart([]))
    }

    const fetchAddress = async()=>{
        try {
          const response = await Axios({
            ...SummaryApi.getAddress 
          })
          const { data : responseData } = response
  
          if(responseData.success){
            dispatch(handleAddAddress(responseData.data))
          }
        } catch (error) {
            // AxiosToastError(error)
        }
      }


      const fetchOrder = async()=>{
        try {
          const response = await Axios({
            ...SummaryApi.getOrderItems,
          })
          const { data : responseData } = response
  
          if(responseData.success){
              dispatch(setOrder(responseData.data))
          }
        } catch (error) {
          console.log(error)
        }
      }

    useEffect(()=>{
        fetchCartItem()
        handleLogout()
        fetchAddress()
        fetchOrder()
    },[user])

    return (
        <GlobalContext.Provider value={{
            fetchCartItem,
            updateCartItem,
            deleteCartItem,
            fetchAddress,
            totalPrice,
            totalQty,
            notDiscountTotalPrice,
            fetchOrder
        }}>
            {children}
        </GlobalContext.Provider>
    )
}

export default GlobalProvider