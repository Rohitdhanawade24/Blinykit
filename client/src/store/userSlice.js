    import { createSlice } from '@reduxjs/toolkit';

    const initialState = {
        _id: "",
        name: "",
        email: "",
        avatar:"",
        Mobile:"",
        verify_email:"",
        last_login_date:"",
        status:"",
        address_details:[],
        shopping_cart:[],
        orderHistory:[],
        role:"",
        
        createdAt:""
    };

    const userSlice = createSlice({
        name: "user",
        initialState,  // Corrected the key name
        reducers: {
            setUserDetails: (state, action) => {
                    state._id = action.payload._id
                    state.name = action.payload.name
                    state.email = action.payload.email  
                    state.avatar=action.payload.avatar
                    state.Mobile= action.payload.Mobile
                    state.verify_email=action.payload.verify_email  
                    state.last_login_date=action.payload.last_login_date
                    state.status=action.payload.status
                    state.address_details= action.payload?.address_details
                    state.shopping_cart=action.payload?.shopping_cart
                    state.orderHistory=action.payload?.orderHistory
                    state.role=action.payload?.role

                                                                // Correctly returning a new state
            },
            updateAvatar:(state,action)=>{
                state.avatar=action.payload.avatar
            },
            logout:(state,action)=>{
                state._id = ""
                    state.name = ""
                    state.email = ""
                    state.avatar=""
                    state.Mobile= ""
                    state.verify_email="" 
                    state.last_login_date=""
                    state.status=""
                    state.address_details=[] 
                    state.shopping_cart=[]
                    state.orderHistory=[]
                    state.role=""
            }
        }
    });

    export const { setUserDetails,logout,updateAvatar} = userSlice.actions;

    export default userSlice.reducer;
