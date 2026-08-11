import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FaRegUserCircle } from "react-icons/fa";
import UserProfileAvataredit from '../component/UserProfileAvataredit';
import { setUserDetails } from '../store/userSlice';
import fetchUserDetails from '../utils/fetchUserDetails';
import Axios from '../utils/axios';
import SummaryApi from '../common/summaryapi';
import AxiosToastError from '../utils/Axiostoast';
import toast from 'react-hot-toast';

const Profile = () => {
    const user = useSelector(state => state.user);
    const dispatch = useDispatch();
    const [openProfileAvatarEdit, setProfileAvatarEdit] = useState(false);
    const [userData, setUserData] = useState({
        name: user.name || '',
        email: user.email || '',
        mobile: user.Mobile || ''
    });
    const [loading, setLoading] = useState(false);

    // Sync local state with Redux state when user updates
    useEffect(() => {
        setUserData({
            name: user.name || '',
            email: user.email || '',
            mobile: user.Mobile || ''
        });
    }, [user]);

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setUserData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await Axios({
                ...SummaryApi.updateUserDetails,
                data: userData
            });

            const { data: responseData } = response;

            if (responseData.success) {
                toast.success(responseData.message || "Profile updated successfully!"); // Ensuring toast message shows
                const updatedUserData = await fetchUserDetails();
                dispatch(setUserDetails(updatedUserData.data));
            } else {
                toast.error(responseData.message || "Failed to update profile.");
            }

        } catch (error) {
            AxiosToastError(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {/* Profile Upload and Display Image */}
            <div className='w-20 h-20 bg-red-500 flex items-center justify-center rounded-full overflow-hidden drop-shadow-sm'>
                {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className='w-full h-full' />
                ) : (
                    <FaRegUserCircle size={65} />
                )}
            </div>
            <button 
                onClick={() => setProfileAvatarEdit(true)} 
                className='text-sm min-w-20 border border-primary-100 hover:border-primary hover:bg-primary-200 px-3 py-1 rounded-full mt-3'
            >
                Edit
            </button>
            {openProfileAvatarEdit && (
                <UserProfileAvataredit close={() => setProfileAvatarEdit(false)} />
            )}

            {/* Form for updating user details */}
            <form onSubmit={handleSubmit} className='grid my-4 gap-4'>
                <div className='grid'>
                    <label htmlFor="name">Name</label>
                    <input 
                        type="text" 
                        id='name' 
                        placeholder='Enter Your name' 
                        className='p-2 bg-blue-50 outline-none border focus-within:border-primary-200 rounded' 
                        value={userData.name} 
                        name='name' 
                        onChange={handleOnChange} 
                        required 
                    />
                </div>

                <div className='grid'>
                    <label htmlFor="email">Email</label>
                    <input 
                        type="email" 
                        id='email' 
                        placeholder='Enter Your email' 
                        className='p-2 bg-blue-50 outline-none border focus-within:border-primary-200 rounded' 
                        value={userData.email} 
                        name='email' 
                        onChange={handleOnChange} 
                        required 
                    />
                </div>

                <div className='grid'>
                    <label htmlFor="mobile">Mobile</label>
                    <input 
                        type="text" 
                        id='mobile' 
                        placeholder='Enter Your mobile' 
                        className='p-2 bg-blue-50 outline-none border focus-within:border-primary-200 rounded' 
                        value={userData.mobile} 
                        name='mobile' 
                        onChange={handleOnChange} 
                        required 
                    />
                </div>

                <button 
                    type="submit" 
                    className='border px-4 py-2 font-semibold hover:bg-primary-100 border-primary-100 text-primary-200 hover:text-neutral-800 rounded'
                    disabled={loading}
                >
                    {loading ? "Updating..." : "Submit"}
                </button>
            </form>
        </div>
    );
};

export default Profile;
