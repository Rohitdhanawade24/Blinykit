import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import AxiosToastError from '../utils/Axiostoast'
import Axios from '../utils/axios'
import SummaryApi from '../common/summaryapi'
import CardLoading from './CardLoading'
import CardProduct from './CardProduct'
import { FaAngleLeft } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";
import { useSelector } from 'react-redux'
import { validURLConvert } from '../utils/validUrlConvert'
const CategoryWiseProductDisplay = ({ id, name }) => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const containerRef=useRef()
    const subCategoryData=useSelector(state => state.product.allSubCategory)
    const loadingCardNumber = new Array(6).fill(null)
    const fetchCategoryWiseProduct = async () => {
        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.getProductByCategory,
                data: {
                    id: id
                }
            })

            const { data: responseData } = response

            if (responseData.success) {
                setData(responseData.data)
            }
        }
        catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchCategoryWiseProduct()
    }, [])

    const HandleScrollRight=()=>{
        containerRef.current.scrollLeft+=200
    }

    const HandleScrollLeft=()=>{
        containerRef.current.scrollLeft-=200
    }


      const HandleRedirectProductListPage = () => {
        // console.log("Clicked Category ID:", id);
        // console.log("Subcategory Data:", subCategoryData);
      
        const subCategory = subCategoryData.find(sub => {
          const filterData = sub.category.some((c) => c._id == id);
          return filterData
        });
        const url=`/${validURLConvert(name)}-${id}/${validURLConvert(subCategory?.name)}-${subCategory?._id}`
        
        return url
    
      
        // console.log("Matched Subcategory:", subCategory);
      };

      const redirectURL=HandleRedirectProductListPage()
      
    return (
        <div>
            <div className='container mx-auto p-4 flex items-center justify-between gap-4'>
                <h3 className='font-semibold text-lg md:text-xl'>{name}</h3>
                <Link  to={redirectURL} className='text-green-600 hover:text-green-400'>See All</Link>
            </div>
            <div className='relative flex items-center'>
                <div className='flex gap-4 md:gap-6 lg:gap-8 container mx-auto px-4 overflow-x-scroll scrollbar-none scroll-smooth ' ref={containerRef}>
                    {loading &&
                        loadingCardNumber.map((_, index) => {
                            return (
                                <CardLoading key={"CategorywiseProductDisplay123" + index} />
                            )
                        })
                    }

                    {
                        data.map((p, index) => {
                            return (
                                <CardProduct data={p} key={p._id + "CategorywiseProductDisplay" + index} />
                            )
                        })  
                    }
                </div>
                <div className='w-full left-0 right-0 container mx-auto px-2 hidden  absolute lg:flex justify-between '>
                    <button onClick={HandleScrollLeft} className='z-10 relative bg-white hover:bg-gray-100 shadow-lg text-lg p-2 rounded-full'>
                        <FaAngleLeft />
                    </button>
                    <button onClick={HandleScrollRight} className='z-10 relative  hover:bg-gray-100  bg-white shadow-lg text-lg  p-2 rounded-full'>
                        <FaAngleRight />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CategoryWiseProductDisplay