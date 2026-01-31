import { createAsyncThunk } from "@reduxjs/toolkit";
import instanceApi from "../../config/axiosInstance";

// GET all employees
export const getEmployees = createAsyncThunk(
  "employee/getEmployees",
  async (_, { rejectWithValue }) => {
    try {
      const response = await instanceApi.get("/users");
      return response.data; // array of employees
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);

// POST new employee
export const postEmployees = createAsyncThunk(
  "employee/postEmployees",
  async (details, { rejectWithValue }) => {
    try {
      const response = await instanceApi.post("/users", details);
      return response.data; // return new employee only

    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);

// DELETE an employee
export const deleteEmployees = createAsyncThunk(
  "employee/deleteEmployees",
  async (id, { rejectWithValue }) => {
    try {
      await instanceApi.delete(`/users/${id}`);
      return id; // return deleted employee id
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);

// EDIT an employee
export const editEmployees = createAsyncThunk(
  "employee/editEmployees",
  async ({ id, details }, { rejectWithValue }) => {
    try {
      const response = await instanceApi.put(`/users/${id}`, details);
      return response.data; 
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);