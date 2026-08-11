export const baseURL = "http://localhost:8000"
const SummaryApi = {
    register: {
        url: '/api/user/register',
        method: 'post'
    },
    login: {
        url: '/api/user/login',
        method: 'post'
    },
    forgot_password: {
        url: '/api/user/forgot-password',
        method: 'put'
    },
    userDetails: {
        url: '/api/user/user-details',
        method: 'get',
    },
    logout: {
        url: '/api/user/logout',
        method: 'get'
    },
    uploadAvatar: {
        url: "/api/user/upload-avatar",
        method: "put"
    },
    updateUserDetails: {
        url: '/api/user/update-user',
        method: 'put'
    },
    addCategory: {
        url: '/api/category/add-category',
        method: 'post'
    },
    uploadImage: {
        url: '/api/file/upload',
        method: 'post'
    }, getCategory: {
          url:'/api/category/get-category',
          method:'get'
    },updateCategory:{
        url:'/api/category/update-category',
        method:'put'
    },deleteCategory:{
        url:'/api/category/delete-category',
        method:'delete'
    },createSubCategory:{
        url:"/api/subcategory/create",
        method:'post'
    },getSubCategory:{
        url:'/api/subcategory/get',
        method:'post'
    },updateSubCategory:{
        url:'/api/subcategory/update',
        method:'put'
    },deleteSubCategory:{
        url:'/api/subcategory/delete',
        method:'delete'
    },addProduct:{
        url:'/api/product/add-product',
        method:'post'
    },getProduct:{
        url:'/api/product/get-product',
        method:'post'
    },getProductByCategory:{
        url:'/api/product/get-product-by-category',
        method:'post'
    },getProductByCategoryAndSubCategory:{
           url:'/api/product/get-product-by-category-and-subcategory',
        method:'post'
    },getProductDetails:{
        url:'/api/product/get-product-details',
        method:'post'
    },UpdateProductdetails:{
         url:'/api/product/update-product-details',
        method:'put'
    },deletedProduct:{
        url:'/api/product/delete-product',
        method:'delete'
    },searchProduct : {
        url : '/api/product/search-product',
        method :'post'
    },addTocart : {
        url : "/api/cart/create-cart",
        method : 'post'
    },getCartItem:{
        url:"/api/cart/get",
        method:'get'
    },UpdateCartItemQty:{
        url:"/api/cart/update-qty",
        method:'put'
    },deleteCartItem:{
        url:"/api/cart/delete-cart-item",
        method:'delete'
    }, createAddress : {
        url : '/api/address/create',
        method : 'post'
    }, getAddress : {
        url : '/api/address/get',
        method : 'get'
    },
    updateAddress : {
        url : '/api/address/update',
        method : 'put'
    },
    disableAddress : {
        url : '/api/address/disable',
        method : 'delete'
    }, CashOnDeliveryOrder : {
        url : "/api/order/cash-on-delivery",
        method : 'post'
    },payment_url : {
        url : "/api/order/checkout",
        method : 'post'
    },getOrderItems : {
        url : '/api/order/order-list',
        method : 'get'
    }
}

export default SummaryApi



