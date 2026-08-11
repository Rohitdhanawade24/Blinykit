import { createSlice } from '@reduxjs/toolkit';

const initialValue={
    allCategory:[],
    loadingCategory:false,
    allSubCategory:[],
    product:[]
}

const ProductSlice=createSlice({
    name:'product',
    initialState:initialValue,
    reducers:{
        setAllCategory:(state,action)=>{
            state.allCategory=[...action.payload]
        },
        setLoadingCategory:(state,action)=>{
           state.loadingCategory=action.payload
        },
        setAllsubCategory:(state,action)=>{
            state.allSubCategory=[...action.payload]
        },
        
    }
})

export const { setAllCategory, setAllsubCategory, setLoadingCategory}=ProductSlice.actions

export default ProductSlice.reducer