import React, { useState } from 'react';
import { IoClose } from "react-icons/io5";
import uploadImage from '../utils/UploadImage';
import Axios from '../utils/axios';
import SummaryApi from '../common/summaryapi';
import toast from 'react-hot-toast'
import AxiosToastError from '../utils/Axiostoast';
const EditCategory = ({ close ,fetchData,data:categoryData}) => {

       const [data, setData] = useState({
            _id:categoryData._id,
            name: categoryData.name,
            image: categoryData.image
        });
    
        const [loading,setloading]=useState(false)
        const handleOnChange = (e) => {
            const { name, value } = e.target;
            setData((prev) => ({
                ...prev,
                [name]: value
            }));
        };
    

    const handleUploadCategory = async (e) => {
        const file = e.target.files[0];

        if (!file) {
            return
        };

        setloading(true)


        try {
            const response = await uploadImage(file);

            // Debugging: Log response to check structure
            console.log("Upload Response:", response);

            if (response && response.data && response.data.url) {
                setloading(false)
                setData((prev) => ({
                    ...prev,
                    image: response.data.url
                }));

            } else {
                console.error("Invalid response structure:", response);
                alert("Failed to upload image. Please try again.");
            }
        } catch (error) {
            console.error("Image upload failed:", error);
            alert("Error uploading image. Please try again.");
        }
    }

    const handleSubmit = async(e) => {
        e.preventDefault();
        try{
         setloading(true)
         const response =await Axios({
            ...SummaryApi.updateCategory,
            data:data   
         })
         const {data:responseData}=response

         if(responseData.success){
           toast.success(responseData.message)
           close()
           fetchData()
         }
        }
        catch(error){
        AxiosToastError(error)
        } finally{
          setloading(false)
        }
    }
    return (
        <section className='fixed top-0 bottom-0 left-0 right-0 p-4 bg-neutral-800 bg-opacity-60 flex items-center justify-center'>
            <div className='bg-white max-w-4xl w-full p-4 rounded'>
                <div className='flex items-center justify-between'>
                    <h1 className='font-semibold'>Update Category</h1>
                    <button onClick={close} className='w-fit block ml-auto'>
                        <IoClose size={20} />
                    </button>
                </div>
                <form className='my-3 grid gap-2' onSubmit={handleSubmit}>
                    <div className='grid gap-1'>
                        <label htmlFor="categoryname">Name</label>
                        <input
                            className='bg-blue-50 p-2 border border-blue-100 focus-within:border-primary-200 outline-none rounded'
                            type="text"
                            id='categoryname'
                            placeholder='Enter category name'
                            value={data.name}
                            name='name'
                            onChange={handleOnChange}
                        />
                    </div>
                    <div className='grid gap-1'>
                        <p>Image</p>
                        <div className='flex gap-4 flex-col lg:flex-row items-center'>
                            <div className='border bg-blue-50 h-36 w-36 flex items-center justify-center rounded'>
                                {data.image ? (
                                    <img
                                        alt='category'
                                        src={data.image}
                                        className='w-full h-full object-scale-down'
                                    />
                                ) : (
                                    <p className='text-sm text-neutral-500'>No Image</p>
                                )}
                            </div>
                            <label htmlFor="uploadCategoryImage">
                                <div className={`${!data.name ? "bg-gray-300" : "border-primary-200 hover:bg-primary-200"} px-4 py-2 rounded cursor-pointer border font-medium`}>
                                    {
                                        loading?"Loading...":"Upload Image"
                                    }
                                </div>
                                <input
                                    disabled={!data.name}
                                    onChange={handleUploadCategory}
                                    type="file"
                                    id='uploadCategoryImage'
                                    className='hidden'
                                />
                            </label>
                        </div>
                    </div>


                    <button className={`${data.name && data.image ? "bg-primary-200" : "bg-slate-200"} py-1 font-semibold hover:bg-primary-100`}> Update Catgeory</button>
                </form>
            </div>
        </section>
    )
}

export default EditCategory