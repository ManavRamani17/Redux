import { configureStore } from "@reduxjs/toolkit";
import counterslice from "./sliceincreament"
const storeincreament = configureStore({

    reducer:{
        counter:counterslice
    }
})
export default storeincreament