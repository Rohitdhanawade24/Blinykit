import React, { useEffect, useState } from 'react'
import UploadSubcategorymodel from '../component/UploadSubcategorymodel'
import Axios from '../utils/axios'
import SummaryApi from '../common/summaryapi'
import AxiosToastError from '../utils/Axiostoast'
import DisplayTable from '../component/DisplayTable'
import { createColumnHelper } from '@tanstack/react-table'
import ViewImage from '../component/ViewImage'
import { HiPencil } from "react-icons/hi2";
import { MdDelete } from "react-icons/md";
import EditSubCategory from '../component/EditSubCategory'
import ConfirmBox from '../component/confirmBox'
import toast from 'react-hot-toast'

const SubCategory = () => {
  const [openAddSubCategory, setopenAddSubCategory] = useState(false)
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const columnHelper = createColumnHelper()
  const [imageURL,setimageURL]=useState("")
  const [openEdit,setopenEdit]=useState(false)
  const[editData,seteditData]=useState({
    _id:""
  })
  const [deleteSubCategory,setdeleteSubCategory]=useState({
    _id:""
  })

  const [openDeleteConfirmBox,setopenDeleteConfirmBox]=useState(false)
  const fetchSubCategory = async () => {
    try {
      setLoading(true)
      const response = await Axios({
        ...SummaryApi.getSubCategory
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
    fetchSubCategory()
  }, [])

  const HandledeleteSubCategory = async () => {
    try {
        if (!deleteSubCategory._id) {
            toast.error("Invalid Subcategory ID");
            return;
        }

        console.log("Deleting SubCategory ID:", deleteSubCategory._id); // Debugging

        const response = await Axios({
            ...SummaryApi.deleteSubCategory,
            data: { _id: deleteSubCategory._id }  // Ensure correct payload format
        });

        const { data: responseData } = response;

        if (responseData.success) {
            toast.success(responseData.message);
            setopenDeleteConfirmBox(false);
            setdeleteSubCategory({ _id: "" });
            await fetchSubCategory();  // Ensure latest data loads
        } else {
            toast.error(responseData.message || "Failed to delete");
        }
    } catch (error) {
        AxiosToastError(error);
    }
};


  const column = [
    columnHelper.accessor('name', {
      header: "Name"
    }),
    columnHelper.accessor('image', {
      header: "Image",
      cell:({row})=>{
        // console.log("row",row.original.image)
        return <div className='flex justify-center items-center'> 
          <img src={row.original.image} alt={row.original.name} className='w-8 h-8 cursor-pointer' onClick={()=>{setimageURL(row.original.image)}}/>
        </div>
      }
    }),
    columnHelper.accessor('category',{
      header:"Category",
      cell:({row})=>{
        return(
        <>
        {
          row.original.category.map((c,index)=>{
            return(
              <p key={c._id+"table"} className='shadow-md px-1 inline-block'>{c.name}</p>
            )
          })
        }
        </>
        )
      }
    }),
    columnHelper.accessor("_id",{
      header:"Action",
      cell:({row})=>{
        return(
          <div className='flex items-center justify-center gap-3'>
            <button onClick={()=>{
              setopenEdit(true)
              seteditData(row.original)
            }} className='p-2 bg-green-100 rounded-full hover:text-green-600'>
            <HiPencil  size={20}/>
            </button>
            <button onClick={()=>{
              setopenDeleteConfirmBox(true) 
              setdeleteSubCategory(row.original)
            }
            } className='p-2 bg-red-100 rounded-full text-red-500 hover:text-red-600'>
            <MdDelete size={20}/>
            </button>
          </div>
        )
      }
    })
  ]

  console.log("subcategorydata", data)
  return (
    <section>
      <div className="p-2 font-semibold bg-white shadow-md flex items-center justify-between">
        <h2 className="font-semibold">Sub Category</h2>
        <button
          onClick={() => { setopenAddSubCategory(true) }}
          className="text-sm border border-primary-200 hover:bg-primary-200 px-3 py-1 rounded">
          Add Sub Category
        </button>
      </div>

      <div className='overflow-auto w-full max-w-[95vw]'>
        <DisplayTable data={data} column={column} />
      </div>

      {
        openAddSubCategory && (
          <UploadSubcategorymodel close={() => setopenAddSubCategory(false)} fetchData={fetchSubCategory} />
        )
      }

      {
        imageURL &&
        <ViewImage url={imageURL} close={()=>setimageURL("")}/>
      }

      {
        openEdit &&
        <EditSubCategory data={editData}  close={()=> setopenEdit(false)} fetchData={fetchSubCategory}/>
      }
      {
        openDeleteConfirmBox && (
          <ConfirmBox  cancel={()=>setopenDeleteConfirmBox(false)}  confirm={ HandledeleteSubCategory}  close={()=>setopenDeleteConfirmBox(false)}/>
        )
      }
    </section>
  )
}

export default SubCategory