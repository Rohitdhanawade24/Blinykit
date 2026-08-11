import React, { useEffect, useState } from 'react'
import SummaryApi from '../common/summaryapi'
import AxiosToastError from '../utils/Axiostoast'
import Axios from '../utils/axios'
const Product = () => {
    const[productData,setProductData]=useState([])
     
    const [page,setpage]=useState(1)
    const fetchProductsData=async()=>{
        try{
            const response =await Axios({
             ...SummaryApi.getProduct,
             data:{
                page:page,
             }
            })

            const{data:responseData}=response
            
            console.log("responseData",responseData)
            if(responseData.success){
                setProductData(responseData.data)
            }
        }
        catch(error){
        AxiosToastError(error)
        }
    }

    useEffect(()=>{
        fetchProductsData()
    },[])

  return (
    <div>Product</div>
  )
}

export default Product