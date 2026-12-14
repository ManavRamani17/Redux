import { createSlice } from "@reduxjs/toolkit";

const counterslice = createSlice({
    name:"counter",
    initialState:{
        value:0
    },
    reducers:{
        increament:(state)=>{
            state.value+=1
        },
        decreament:(state)=>{
            state.value-=1
        }
    }

})
export const {increament,decreament} = counterslice.actions
export default counterslice.reducer