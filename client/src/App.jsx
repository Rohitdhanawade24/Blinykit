import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUserDetails } from './store/userslice';
import { setAllCategory, setAllsubCategory, setLoadingCategory } from './store/ProductSclice'; // Fixed incorrect import
import fetchUserDetails from './utils/fetchUserDetails';
import Axios from './utils/axios';
import SummaryApi from './common/summaryapi';
import AxiosToastError from './utils/Axiostoast';
import Header from './component/Header';
import Footer from './component/Footer';
import toast, { Toaster } from 'react-hot-toast';
import { handleAddItemCart } from './store/cartProduct';
import GlobalProvider from './provider/GlobalProvider';
import CartMobileLink from './component/CartMobile';
function App() {
  const dispatch = useDispatch();
  const location=useLocation()
  const fetchUser = async () => {
    try {
      const userData = await fetchUserDetails();

      if (userData && userData.data) {
        dispatch(setUserDetails(userData.data));
      } else {
        console.error("Error: Invalid user data structure", userData);
      }
    } catch (error) {
      console.error("Error fetching user details:", error);
    }
  };

  const fetchCategory = async () => {
    try {
      dispatch(setLoadingCategory(true))
      const response = await Axios({ ...SummaryApi.getCategory });
      if (response?.data?.success) {
        dispatch(setAllCategory(response.data.data));
      } else {
        console.error("Invalid category response:", response);
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      dispatch(setLoadingCategory(false))
    }
  };

  const fetchsubCategory = async () => {
    try {
      const response = await Axios({ ...SummaryApi.getSubCategory });
      if (response?.data?.success) {
        dispatch(setAllsubCategory(response.data.data));
      } else {
        console.error("Invalid category response:", response);
      }
    } catch (error) {
      AxiosToastError(error);
    }
  }



  useEffect(() => {
    fetchUser();
    fetchCategory();
    fetchsubCategory();
    // fetchCartItem();
  }, []);


  return (

    <GlobalProvider>
      <Header />
      <main className="min-h-[78vh]">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
      {
        location.pathname!=='/checkout' &&(
          <CartMobileLink/>
        )
      }
    </GlobalProvider>
  );
}

export default App;
