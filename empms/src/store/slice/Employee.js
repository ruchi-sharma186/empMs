import { createSlice } from "@reduxjs/toolkit";
import { deleteEmployees, editEmployees, getEmployees, postEmployees } from "./EmpThunk";

const initialState = {
  employees: [],
  loading: false, 
  error: null
};

const employeeSlice = createSlice({
  name: "employee",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
   
    builder
      // GET Employees
      .addCase(getEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getEmployees.fulfilled, (state, action) => { 
        state.employees = action.payload;
        state.loading = false;
      })
      .addCase(getEmployees.rejected, (state, action) => { 
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      })

      // POST Employee
      .addCase(postEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(postEmployees.fulfilled, (state, action) => { 
        // push new employee to the array
        state.employees.push(action.payload);
        state.loading = false;
      })
      .addCase(postEmployees.rejected, (state, action) => { 
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      })

      // DELETE Employee
      .addCase(deleteEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteEmployees.fulfilled, (state, action) => { 
        // remove deleted employee by id
        state.employees = state.employees.filter(emp => emp._id !== action.payload.id);
        state.loading = false;
      })
      .addCase(deleteEmployees.rejected, (state, action) => { 
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      })

      // EDIT Employee
      .addCase(editEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editEmployees.fulfilled, (state, action) => { 
        // find the employee and update it
        const index = state.employees.findIndex(emp => emp.id === action.payload.id);
        if (index !== -1) {
          state.employees[index] = action.payload;
        }
        state.loading = false;
      })
      .addCase(editEmployees.rejected, (state, action) => { 
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  }
});

export default employeeSlice.reducer;
