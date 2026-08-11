import React, { useEffect, useState } from 'react'
import SummaryApi from '../common/summaryapi'
import AxiosToastError from '../utils/Axiostoast'
import Axios from '../utils/axios'
import Loading from '../component/Loading'
import ProductCardAdmin from '../component/ProductCardAdmin'
import { IoSearchOutline } from "react-icons/io5";
import EditProductAdmin from '../component/EditProductAdmin'

const ProductAdmin = () => {
    const [productData, setProductData] = useState([])

    const [page, setpage] = useState(1)
    const [loading, setLoading] = useState(false)
    const [totalPageCount, settotalPageCount] = useState(1)
    const [search, setsearch] = useState("")
    const fetchProductsData = async () => {
        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.getProduct,
                data: {
                    page: page,
                    limit: 12,
                    search: search
                }
            })

            const { data: responseData } = response

            console.log("responseData", responseData)
            if (responseData.success) {
                settotalPageCount(responseData.totalNoPage)
                setProductData(responseData.data)
            }
        }
        catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProductsData()
    }, [page])

    const HandleNext = () => {
        if (page !== totalPageCount) {
            setpage(preve => preve + 1)
        }

    }


    const HandlePrevious = () => {
        if (page > 1) {
            setpage(preve => preve - 1)
        }

    }

    const HandleOnChange = (e) => {
        const { value } = e.target
        setsearch(value)
        setpage(1)
    }

    useEffect(() => {

        let flag = true
        const interval = setTimeout(() => {
            if (flag) {
                fetchProductsData()
            }

            flag = false
        }, 300);

        return () => {
            clearTimeout(interval)
        }
    }, [search])


    return (
        <section>
            <div className="p-2  bg-white shadow-md flex items-center justify-between gap-4">
                <h2 className="font-semibold">Product</h2>
                <div className='h-full  min-w-24 max-w-56 w-full  bg-blue-50  px-4 flex items-center gap-3 py-2  rounded border  focus-within:border-primary-200'>
                    <IoSearchOutline size={25} />
                    <input onChange={HandleOnChange} value={search} type="text" placeholder='Search product here...' className='h-full w-full  outline-none bg-transparent' />
                </div>
            </div>
            {
                loading && (
                    <Loading />
                )
            }

            <div className='p-4 bg-blue-50'>
                <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6'>
                    {
                        productData.map((p, index) => {
                            return (
                                <ProductCardAdmin data={p} fetchProductData={fetchProductsData}/>
                            )
                        })
                    }
                </div>
                <div className='flex justify-between  my-4'>
                    <button onClick={HandlePrevious} className='border border-primary-200 px-4 py-1 hover:bg-primary-200'>
                        Previous
                    </button>
                    <button className='w-full bg-slate-100'>
                        {page}/{totalPageCount}
                    </button>
                    <button onClick={HandleNext} className='border border-primary-200 px-4 py-1 hover:bg-primary-200'>
                        Next
                    </button>
                </div>
            </div>

      
        </section>
    )
}

export default ProductAdmin