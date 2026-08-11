import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, redirect, useNavigate } from 'react-router-dom'
import Divider from './Divider'
import Axios from '../utils/axios'
import SummaryApi from '../common/summaryapi'
import { logout } from '../store/userSlice'
import toast from "react-hot-toast";
import AxiosToastError from '../utils/Axiostoast'
import { FiExternalLink } from "react-icons/fi";
import isAdmin from '../utils/isAdmin'
const UserMenu = ({ close }) => {

  const user = useSelector((state) => state.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const HandleClose = () => {
    if (close) {
      close()
    }
  }
  const handleLogout = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.logout
      })
      console.log("logout", response)
      if (response.data.success) {
        dispatch(logout())
        localStorage.clear()
        toast.success(response.data.message)
        navigate("/")
      }
    }
    catch (error) {
      AxiosToastError(error)
    }

  }
  return (
    <div>
      <div className='font-semibold'> My Account</div>
      <div onClick={HandleClose} className='text-sm flex items-center gap-2'><span className='max-w-52 text-ellipsis line-clamp-1'>{user.name || user.Mobile} <span className='text-medium text-red-600 '>({user.role==="ADMIN"? "Admin": ""})</span></span> <Link to={"/dashboard/profile"} className='hover:text-primary-100'> <FiExternalLink /> </Link></div>

      <Divider />

      <div className='text-sm grid gap-2'>
        {

          isAdmin(user.role) && (
            <Link onClick={HandleClose} to={"/dashboard/category"} className='px-2 hover:bg-orange-200 '>Category</Link>

          )

        }

        {

          isAdmin(user.role) && (

            <Link onClick={HandleClose} to={"/dashboard/subcategory"} className='px-2 hover:bg-orange-200 '>Sub Category</Link>

          )

        }

        {

          isAdmin(user.role) && (

            <Link onClick={HandleClose} to={"/dashboard/upload-product"} className='px-2 hover:bg-orange-200 '>Upload Product</Link>


          )

        }
        {

          isAdmin(user.role) && (

          
            <Link onClick={HandleClose} to={"/dashboard/product"} className='px-2 hover:bg-orange-200 '>Product</Link>


          )

        }
        <Link onClick={HandleClose} to={"/dashboard/myorders"} className='px-2 hover:bg-orange-200 '>My Orders</Link>
        <Link onClick={HandleClose} to={"/dashboard/address"} className='px-2 hover:bg-orange-200  '>Adresses</Link>

        <button onClick={handleLogout} className='text-left px-2 hover:bg-orange-200 '>Logout</button>
      </div>
    </div>
  )
}

export default UserMenu