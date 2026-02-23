import { configureStore } from "@reduxjs/toolkit";
import { myslice } from "./todoslice";
import { userslice } from "./userslics";

export const store = configureStore({
    reducer :{
        todo : myslice.reducer,
        data : userslice.reducer
    }
})