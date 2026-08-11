import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Home from '../pages/Home'
import Searchpage from '../pages/Searchpage';
import Login from '../pages/login';
import Register from '../pages/Register';
import ForgotPassword from '../pages/ForgotPassword';
import VerifyOtp from '../pages/VerifyOtp';
import UserMenuMobile from '../pages/UserMenuMobile';
import Dashboard from '../layouts/Dashboard';
import Profile from '../pages/profile';
import MyOrders from '../pages/MyOrders';
import Address from '../pages/Address';
import Category from '../pages/Category';
import SubCategory from '../pages/SubCategory';
import UploadProduct from '../pages/UploadProduct';
import ProductAdmin from '../pages/ProductAdmin';
import AdminPermission from '../layouts/AdminPermission';
import ProductListPage from '../pages/ProductListPage';
import ProductDisplayPage from '../pages/ProductDisplayPage';
import CartMobile from '../pages/CartMobile';
import CheckoutPage from '../pages/CheckoutPage';
import Success from '../pages/Success';
import Cancel from '../pages/Cancel';
const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "",
                element: <Home />
            }, {

                path: "Search",
                element: <Searchpage />
            }, {
                path: "login",
                element: <Login />
            }, {
                path: "register",
                element: <Register />
            }, {
                path: "forgot-password",
                element: <ForgotPassword />
            }, {
                path: "verification-otp",
                element: <VerifyOtp />
            }, {
                path: "user",
                element: <UserMenuMobile />
            }, {
                path: "dashboard",
                element: <Dashboard />,
                children: [
                    {
                        path: "profile",
                        element: <Profile />
                    }, {
                        path: "myorders",
                        element: <MyOrders />
                    }, {
                        path: "address",
                        element: <Address />
                    }, {
                        path: "category",
                        element: <AdminPermission> <Category /></AdminPermission>
                    }, {
                       path:"subcategory",
                       element:<AdminPermission><SubCategory/></AdminPermission>
                    },{
                        path:"upload-product",
                        element:<AdminPermission><UploadProduct/></AdminPermission>
                    },{
                        path:"product",
                        element:<AdminPermission><ProductAdmin/></AdminPermission>
                    }
                ]
            },{
                path:":category",
                children:[
                    {
                        path:":subCategory",
                        element:<ProductListPage/>  
                    }
                ]
            },{
                path:"product/:product",
                element:<ProductDisplayPage/>
            },{
                path:"cart",
                element:<CartMobile/>
            },{
                path : "checkout",
                element : <CheckoutPage/>
            },{
                path:"success",
                element:<Success/>
            },{
                 path:"cancel",
                 element:<Cancel/>  
            }
        ]
    }
])


export default router
