import { createSlice } from "@reduxjs/toolkit"

const theme = createSlice({
    name:"dark",
    initialState:{
    value:true
    },
    reducers:{
        toggle:(state)=>{
            state.value = !state.value
        }
    }
})

export const {toggle} = theme.actions
export default theme.reducer