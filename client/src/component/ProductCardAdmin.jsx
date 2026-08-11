import React, { useState } from 'react'
import EditProductAdmin from './EditProductAdmin'
import  ConfirmBox from '../component/ConfirmBox'
import { IoClose } from 'react-icons/io5'
import SummaryApi from '../common/summaryapi'
import Axios from '../utils/axios'
import AxiosToastError from '../utils/Axiostoast'
import toast from 'react-hot-toast'
const ProductCardAdmin = ({data,fetchProductData}) => {
  const [editOpen,seteditOpen] =useState(false)
  const [openDelete,setOpenDelete] = useState(false)

  
  const handleDeleteCancel  = ()=>{
    setOpenDelete(false)
}

  const handleDelete = async()=>{
    try {
      const response = await Axios({
        ...SummaryApi.deletedProduct,
        data : {
          _id : data._id
        }
      })

      const { data : responseData } = response

      if(responseData.success){
          toast.success(responseData.message)
          if(fetchProductData){
            fetchProductData()
          }
          setOpenDelete(false)
      }
    } catch (error) {
      AxiosToastError(error)
    }
  }
  return (
    <div className='w-38 p-4 bg-white rounded'>
        <div>
            <img src={data?.image[0]} alt={data.name} className='w-full h-full object-scale-down' />
        </div>
        <div>
            <p className='text-ellipsis line-clamp-2 font-medium'>{data?.name}</p>
            <p className='text-slate-400'>{data?.unit}</p>
            <div className='grid grid-cols-2 gap-3'>
              <button onClick={()=>seteditOpen(true)} className='border px-1 py-1 text-sm border-green-600 bg-green-100 hover:bg-green-200 text-green-800 rounded'>Edit</button>
              <button onClick={()=>setOpenDelete(true)} className='border px-1 py-1 text-sm border-red-600 bg-red-100 hover:bg-red-200 text-red-800 rounded'>Delete</button>
            </div>
                 {
                  editOpen &&(

                    <EditProductAdmin fetchProductData={fetchProductData} data={data} close={()=>seteditOpen(false)}/>
                  )
                 }
            
                {
                  openDelete && (
                    <section className='fixed top-0 left-0 right-0 bottom-0 bg-neutral-600 z-50 bg-opacity-70 p-4 flex justify-center items-center '>
                        <div className='bg-white p-4 w-full max-w-md rounded-md'>
                            <div className='flex items-center justify-between gap-4'>
                                <h3 className='font-semibold'>Permanent Delete</h3>
                                <button onClick={()=>setOpenDelete(false)}>
                                  <IoClose size={25}/>
                                </button>
                            </div>
                            <p className='my-2'>Are you sure want to delete permanent ?</p>
                            <div className='flex justify-end gap-5 py-4'>
                              <button onClick={handleDeleteCancel} className='border px-3 py-1 rounded bg-red-100 border-red-500 text-red-500 hover:bg-red-200'>Cancel</button>
                              <button onClick={handleDelete} className='border px-3 py-1 rounded bg-green-100 border-green-500 text-green-500 hover:bg-green-200'>Delete</button>
                            </div>
                        </div>
                    </section>
                  )
                }            
        </div>

    </div>
  )
}

export default ProductCardAdmin