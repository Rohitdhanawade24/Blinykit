import React, { useEffect, useState } from 'react';
import UploadCategory from '../component/UploadCategory';
import Loading from '../component/Loading';
import Nodata from '../component/Nodata';
import Axios from '../utils/axios';
import SummaryApi from '../common/summaryapi';
import EditCategory from '../component/EditCategory';
import ConfirmBox from '../component/confirmBox'; // Fixed import (uppercase)
import toast from 'react-hot-toast';
import AxiosToastError from '../utils/Axiostoast';
import { useSelector } from 'react-redux';

const Category = () => {
    const [openUploadCategory, setOpenUploadCategory] = useState(false);
    const [loading, setLoading] = useState(false);
    const [categoryData, setCategoryData] = useState([]);
    const [openEdit, setOpenEdit] = useState(false);
    const [editData, setEditData] = useState({
        name: "",
        image: "",
    });
    const [openConfirmBoxDelete, setOpenConfirmBoxDelete] = useState(false);
    const [deleteCategory, setDeleteCategory] = useState({ _id: "" });
    // const allCategory=useSelector(state=>state.product.allCategory)

    //     useEffect(()=>{
    //         setCategoryData(allCategory)
    //     },[allCategory])

    const fetchCategory = async () => {
        try {
            setLoading(true);
            const response = await Axios({ ...SummaryApi.getCategory });
            const { data: responseData } = response;

            if (responseData.success) {
                setCategoryData(responseData.data);
            }
        } catch (error) {
            AxiosToastError(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategory();
    }, []);

    const handleDeleteCategory = async () => {
        try {
            const response = await Axios({
                ...SummaryApi.deleteCategory,
                data: deleteCategory,
            });

            const { data: responseData } = response;

            if (responseData.success) {
                toast.success(responseData.message);
                fetchCategory();
                setOpenConfirmBoxDelete(false);
            }
        } catch (error) {
            AxiosToastError(error);
        }
    };

    return (
        <section>
            <div className="p-2 font-semibold bg-white shadow-md flex items-center justify-between">
                <h2 className="font-semibold">Category</h2>
                <button 
                    onClick={() => setOpenUploadCategory(true)} 
                    className="text-sm border border-primary-200 hover:bg-primary-200 px-3 py-1 rounded">
                    Add Category
                </button>
            </div>

            {!categoryData.length && !loading && <Nodata />}

            <div className="p-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                {categoryData.map((category, index) => (
                    <div key={category._id || index} className="w-32 h-56 rounded shadow-md">
                        <img src={category.image} alt={category.name} className="w-full object-scale-down" />
                        <div className="items-center h-9 flex gap-2"> 
                            <button
                                onClick={() => {
                                    setOpenEdit(true);
                                    setEditData(category);
                                }}
                                className="flex-1 bg-green-100 hover:bg-green-200 text-green-600 font-medium py-1 rounded">
                                Edit
                            </button>
                            <button
                                onClick={() => {
                                    setOpenConfirmBoxDelete(true);
                                    setDeleteCategory(category);
                                }}
                                className="flex-1 bg-red-100 hover:bg-red-200 text-red-600 font-medium py-1 rounded">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {loading && <Loading />}

            {openUploadCategory && (
                <UploadCategory fetchData={fetchCategory} close={() => setOpenUploadCategory(false)} />
            )}

            {openEdit && (
                <EditCategory data={editData} close={() => setOpenEdit(false)} fetchData={fetchCategory} />
            )}

            {openConfirmBoxDelete && (
                <ConfirmBox 
                    close={() => setOpenConfirmBoxDelete(false)} 
                    cancel={() => setOpenConfirmBoxDelete(false)} 
                    confirm={handleDeleteCategory} 
                />
            )}
        </section>
    );
};

export default Category;
