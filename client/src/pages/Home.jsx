import React, { useState } from 'react'
// import banner from '../assets/banner.jpg'
import bannerMobile from '../assets/banner-mobile.jpg'
import { useSelector } from 'react-redux'
import { validURLConvert } from '../utils/validUrlConvert'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import CategoryWiseProductDisplay from '../component/CategoryWiseProductDisplay'
const Home = () => {
  const loadingCategory = useSelector(state => state.product.loadingCategory)
  const categoryData = useSelector(state => state.product.allCategory)
  const subCategoryData=useSelector(state => state.product.allSubCategory)

  const navigate=useNavigate()
  const HandleRedirectProductListPage = (id, cat) => {
    // console.log("Clicked Category ID:", id);
    // console.log("Subcategory Data:", subCategoryData);
  
    const subCategory = subCategoryData.find(sub => {
      const filterData = sub.category.some((c) => c._id == id);
      return filterData
    });
    const url=`/${validURLConvert(cat)}-${id}/${validURLConvert(subCategory.name)}-${subCategory._id}`
    navigate(url)
    console.log(url)

  
    // console.log("Matched Subcategory:", subCategory);
  };
  
  // console.log("Category Data:", categoryData);
  return (
    <section className='bg-white'>
      <div className=' container mx-auto  my-4'>
        <div className={`w-full h-full min-h-48 bg-blue-100 rounded ${!bannerMobile && "animate-pulse my-2"}`}>
          <img src={bannerMobile} alt='banner' className='w-full h-full hidden lg:block' />
          <img src={bannerMobile} alt='banner' className='w-full h-full lg:hidden' />
        </div>
      </div>

      <div className='container mx-auto px-4 my-2 grid grid-cols-5 md:grid-cols-7 lg:grid-cols-10 gap-4'>
        {
          loadingCategory ? (
            new Array(12).fill(null).map((c,index) => {
              return (
                <div key={index+"loadingcategory"} className='bg-white rounded p-4 min-h-36 grid gap-2 shadow animate-pulse'>
                  <div className='bg-blue-100 min-h-24 rounded'></div>
                  <div className='bg-blue-100 h-8 rounded'></div>
                </div>
              )
            })
          ) : (
            categoryData.map((cat,index) => {
              return (
                <div key={cat._id + "displayCategory"} className='w-full h-full' onClick={()=>HandleRedirectProductListPage(cat._id,cat.name)} >
                  <div>
                    <img src={cat.image} className='w-full h-full object-scale-down' alt="" />
                  </div>
                </div>
              )
            })

          )
        }
      </div>

      {
        // diplay category product
      }
      {
        categoryData.map((c,index)=>{
          return(
            <CategoryWiseProductDisplay key={c?._id +"Categorywiseproduct"} id={c?._id} name={c?.name}/>
          )
        })
      }
      

    </section>
  )
}

export default Home