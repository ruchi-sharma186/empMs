import { configureStore } from "@reduxjs/toolkit";
import popupReducer from './slice/PopUp'
import employeeReducer from './slice/Employee'

export const store = configureStore({
    reducer:{
   popup : popupReducer,
   employee: employeeReducer
    }
})