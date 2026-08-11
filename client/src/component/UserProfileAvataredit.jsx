import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaRegUserCircle } from "react-icons/fa";
import Axios from '../utils/axios';
import SummaryApi from '../common/summaryapi';
import AxiosToastError from '../utils/Axiostoast';
import { updateAvatar } from '../store/userSlice';
import { IoClose } from "react-icons/io5";
const UserProfileAvataredit = ({close}) => {
  const user = useSelector(state => state.user);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState(user.avatar); // Local state for immediate UI update
  const fileInputRef = useRef(null); // Ref to reset file input

  const handleUploadAvatarImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    try {
      setLoading(true);
      const response = await Axios({
        ...SummaryApi.uploadAvatar,
        data: formData
      });

      const { data: responseData } = response;

      // Update Redux store and local state
      dispatch(updateAvatar(responseData.data.avatar));
      setAvatar(responseData.data.avatar);

      // Reset file input field
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      console.log(response);
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className='fixed top-0 bottom-0 left-0 right-0 bg-neutral-900 bg-opacity-60 p-4 flex items-center justify-center'>
      <div className='bg-white max-w-sm w-full rounded p-4 flex flex-col items-center justify-center'>
      <button onClick={close} className='text-neutral-800 w-fit block ml-auto'>
                <IoClose size={20}/>
            </button>
        <div className='w-20 h-20 bg-red-500 flex items-center justify-center rounded-full overflow-hidden drop-shadow-sm'>
          {avatar ? (
            <img src={avatar} alt={user.name} className='w-full h-full' />
          ) : (
            <FaRegUserCircle size={65} />
          )}
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="uploadProfile">
            <div className='border border-primary-200 hover:bg-primary-200 px-4 py-1 rounded text-sm my-3'>
              {loading ? "Uploading..." : "Upload"}
            </div>
          </label>
          <input 
            ref={fileInputRef}
            onChange={handleUploadAvatarImage} 
            type="file" 
            id='uploadProfile' 
            className='hidden' 
          />
        </form>
      </div>
    </section>
  );
};

export default UserProfileAvataredit;
