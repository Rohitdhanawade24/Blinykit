import React, { useState } from 'react'
import { FaCloudUploadAlt } from "react-icons/fa";
import uploadImage from '../utils/UploadImage'
import Loading from '../component/Loading'
import ViewImage from '../component/ViewImage';
import { MdDelete } from "react-icons/md";
import { useSelector } from 'react-redux';
import { IoClose } from "react-icons/io5";
import Addfieldcomponent from '../component/Addfieldcomponent';
import Axios from '../utils/axios';
import SummaryApi from '../common/summaryapi';
import AxiosToastError from '../utils/Axiostoast'
import successAlert from '../utils/successAlert';
import { useEffect } from 'react';
const UploadProduct = () => {
  const [data, setData] = useState({
    name: "",
    image: [],
    category: [],
    subCategory: [],
    unit: "",
    stock: "",
    price: "",
    discount: "",
    description: "",
    more_details: {},
  })

  const [imageloading, setimageLoading] = useState(false)
  const [ViewImageURl, setViewImageURl] = useState("")
  const allCategory = useSelector(state => state.product.allCategory)
  const [selectCategory, setselectCategory] = useState("")
  const [selectSubCategory, setselectSubCategory] = useState("")
  const allSubCategory = useSelector(state => state.product.allSubCategory)
  const [openAddField, setopenAddField] = useState(false)
  const [fieldName, setfieldName] = useState("")
 
  const HandleChange = (e) => {
    const { name, value } = e.target
    setData((preve) => {
      return {
        ...preve,
        [name]: value
      }
    })
  }

  const HandleUploadImage = async (e) => {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    try {
      setimageLoading(true)
      const response = await uploadImage(file);

      console.log("Upload Response:", response); // Log response to inspect structure

      // Dynamically extract image URL
      const imageUrl =
        response?.data?.data?.url ||
        response?.data?.url ||
        response?.url; // Handle different possible structures

      if (!imageUrl) {
        throw new Error("Image URL not found in response");
      }

      setData((prev) => ({
        ...prev,
        image: [...(prev.image || []), imageUrl],
      }));
    } catch (error) {
      console.error("Error uploading image:", error);
    }
    setimageLoading(false)
  };


  const HandleDeleteImage = async (index) => {

    data.image.splice(index, 1)
    setData((preve) => {
      return {
        ...preve
      }
    })
  }

  const handleRemoveCategory = async (index) => {
    data.category.splice(index, 1)
    setData((preve) => {
      return {
        ...preve
      }
    })
  }

  const handleRemovesubCategory = async (index) => {
    data.subCategory.splice(index, 1)
    setData((preve) => {
      return {
        ...preve
      }
    })
  }

  const handleAddField = async () => {
    setData((preve) => {
      return {
        ...preve,
        more_details: {
          ...preve.more_details,
          [fieldName]: ""
        }
      }
    })

    setfieldName("")
    setopenAddField(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log("Form Data before submission:", data);
  
    try {
      const response = await Axios({
        ...SummaryApi.addProduct,
        data: data,
        headers: {
          "Content-Type": "application/json",  // Ensure correct content type
        },
      });
  
      const { data: responseData } = response;
  
      if (responseData.success) {
        successAlert(responseData.message);
        setData({
          name: "",
          image: [],
          category: [],
          subCategory: [],
          unit: "",
          stock: "",
          price: "",
          discount: "",
          description: "",
          more_details: {},
        })
      } else {
        console.error("API Response Error:", responseData);
      }
    } catch (error) {
      console.error("Error in API call:", error);
      AxiosToastError(error);
    }
  };



  return (
    <section>
      <div className="p-2 font-semibold bg-white shadow-md flex items-center justify-between">
        <h2 className="font-semibold">Upload Product</h2>
      </div>
      <div className='grid p-3'>
        <form action="" className='grid gap-4' onSubmit={handleSubmit}>
          <div className='grid gap-1'>
            <label htmlFor='name' className='font-medium'>Name</label>
            <input id='name' type="text" name='name' placeholder='Enter Product name' value={data.name} onChange={HandleChange} required className='bg-blue-50 p-2 outline-none border focus:focus-within:border-primary-200 rounded' />
          </div>

          <div className='grid gap-1'>
            <label htmlFor='description' className='font-medium'>Description</label>
            <textarea id='description' type="text" name='description' placeholder='Enter Product description' value={data.description} multiple rows={2} onChange={HandleChange} required className='bg-blue-50 p-2 outline-none border focus:focus-within:border-primary-200 rounded resize-none' />
          </div>

          <div>
            <p>Image</p>
            <div>
              <label htmlFor='productImage' className='bg-blue-100 h-24 border rounded flex justify-center items-center cursor-pointer font-medium'>
                <div className='text-center flex justify-center items-center flex-col'>
                  {
                    imageloading ? <Loading /> : (
                      <>
                        <FaCloudUploadAlt size={35} />
                        <p>Upload Image</p>
                      </>
                    )
                  }
                </div>
                <input type="file" id='productImage' accept='image' className='hidden' onChange={HandleUploadImage} />
              </label>
              {
                //Display uploaded images 
              }
              <div className='flex flex-wrap gap-4'>
                {
                  data.image.map((img, index) => {
                    return (
                      <div key={img + index} className='h-20 mt-1 w-20 min-w-20 bg-blue-50 border relative group'>
                        <img src={img} alt={img} className='w-full h-full object-scale-down cursor-pointer' onClick={() => setViewImageURl(img)} />
                        <div onClick={() => HandleDeleteImage(index)} className='absolute bottom-0 right-0 p-1 bg-red-600 hover:bg-red-600 rounded text-white hidden group-hover:block cursor-pointer'>
                          <MdDelete />
                        </div>
                      </div>
                    )
                  })
                }
              </div>
            </div>
          </div>

          <div className='grid gap-1'>
            <label className='font-medium'>Category</label>
            <div>
              <select
                className='bg-blue-50 border w-full p-2 rounded'
                value={selectCategory}
                onChange={(e) => {
                  const value = e.target.value
                  const category = allCategory.find(el => el._id === value)

                  setData((preve) => {
                    return {
                      ...preve,
                      category: [...preve.category, category],
                    }
                  })
                  setselectCategory("")
                }}
              >
                <option value={""}>Select Category</option>
                {
                  allCategory.map((c, index) => {
                    return (
                      <option value={c?._id}>{c.name}</option>
                    )
                  })
                }
              </select>
              <div className='flex flex-wrap gap-3'>
                {
                  data.category.map((c, index) => {
                    return (
                      <div key={c._id + index + "productsection"} className='text-sm flex items-center gap-1 bg-blue-50 mt-2'>
                        <p>{c.name}</p>
                        <div className='hover:text-red-500 cursor-pointer' onClick={() => handleRemoveCategory(index)}>
                          <IoClose size={20} />
                        </div>
                      </div>
                    )
                  })
                }
              </div>
            </div>
          </div>

          <div className='grid gap-1'>
            <label className='font-medium'>SubCategory</label>
            <div>
              <select
                className='bg-blue-50 border w-full p-2 rounded'
                value={selectSubCategory}
                onChange={(e) => {
                  const value = e.target.value
                  const subCategory = allSubCategory.find(el => el._id === value)

                  setData((preve) => {
                    return {
                      ...preve,
                      subCategory: [...preve.subCategory, subCategory],
                    }
                  })
                  setselectSubCategory("")
                }}
              >
                <option value={""}>Select subCategory</option>
                {
                  allSubCategory.map((c,index) => {
                    return (
                      <option value={c?._id}>{c.name}</option>
                    )
                  })
                }
              </select>
              <div className='flex flex-wrap gap-3'>
                {
                  data.subCategory.map((c,index) => {
                    return (
                      <div key={c._id + index + "productsection"} className='text-sm flex items-center gap-1 bg-blue-50 mt-2'>
                        <p>{c.name}</p>
                        <div className='hover:text-red-500 cursor-pointer' onClick={() => handleRemovesubCategory(index)}>
                          <IoClose size={20} />
                        </div>
                      </div>
                    )
                  })
                }
              </div>
            </div>
          </div>

          <div className='grid gap-1'>
            <label htmlFor='unit' className='font-medium'>Unit</label>
            <input id='unit' type="text" name='unit' placeholder='Enter Product unit' value={data.unit} onChange={HandleChange} required className='bg-blue-50 p-2 outline-none border focus:focus-within:border-primary-200 rounded' />
          </div>


          <div className='grid gap-1'>
            <label htmlFor='stock' className='font-medium'>Number of Stock</label>
            <input id='stock' type="number" name='stock' placeholder='Enter Product stock' value={data.stock} onChange={HandleChange} required min={0} className='bg-blue-50 p-2 outline-none border focus:focus-within:border-primary-200 rounded' />
          </div>

          <div className='grid gap-1'>
            <label htmlFor='price' className='font-medium'>Enter price</label>
            <input id='price' type="number" name='price' placeholder='Enter Product  price' value={data.price} onChange={HandleChange} required min={0} className='bg-blue-50 p-2 outline-none border focus:focus-within:border-primary-200 rounded' />
          </div>

          <div className='grid gap-1'>
            <label htmlFor='discount' className='font-medium'>Discount</label>
            <input id='discount' type="number" name='discount' placeholder='Enter Product  discount' value={data.discount} onChange={HandleChange} required min={0} className='bg-blue-50 p-2 outline-none border focus:focus-within:border-primary-200 rounded' />
          </div>

          {/* Add more fields*/}


          {
            Object.keys(data?.more_details)?.map((k, index) => {
              return (
                <div className='grid gap-1'>
                  <label className='font-medium' htmlFor={k}>{k}</label>
                  <input
                    id={k}
                    type="text"
                    value={data?.more_details[k]}
                    onChange={(e) => {
                      const value = e.target.value
                      setData((preve) => {
                        return {
                          ...preve,
                          more_details: {
                            ...preve.more_details,
                            [k]: value
                          }
                        }
                      })
                    }}
                    required
                    min={0}
                    className='bg-blue-50 p-2 outline-none border focus:focus-within:border-primary-200 rounded' />
                </div>
              )
            })
          }

          <div onClick={() => setopenAddField(true)} className='inline-block  hover:bg-primary-200 bg-white py-1 px-3 w-32 text-center font-semibold border border-primary-200 hover:text-neutral-900 cursor-pointer'>
            Add Fields
          </div>


          <button className='bg-primary-100 hover:bg-primary-200 py-2 rounded font-semibold'>
            Submit
          </button>


        </form>
      </div>
      {
        ViewImageURl && (
          <ViewImage url={ViewImageURl} close={() => setViewImageURl("")} />
        )
      }

      {
        openAddField && (
          <Addfieldcomponent
            value={fieldName}
            onChange={(e) => {
              setfieldName(e.target.value)
            }}
            submit={handleAddField}
            close={() => setopenAddField(false)} />
        )
      }
    </section>
  )
}

export default UploadProduct