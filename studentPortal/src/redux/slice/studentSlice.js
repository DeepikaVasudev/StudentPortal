
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:3000/students"; 


export const fetchStudents = createAsyncThunk("students/fetchStudents", async () => {
  const res = await axios.get(API_URL);
  return res.data;
});


export const addStudent = createAsyncThunk("students/addStudent", async (student) => {
  const res = await axios.post(API_URL, student);
  return res.data;
});


export const updateStudent = createAsyncThunk("students/updateStudent", async (student) => {
  const res = await axios.put(`${API_URL}/${student.id}`, student);
  return res.data;
});


export const deleteStudent = createAsyncThunk("students/deleteStudent", async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

const studentsSlice = createSlice({
  name: "students",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => { state.loading = true; })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(addStudent.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(updateStudent.fulfilled, (state, action) => {
        const idx = state.list.findIndex(s => s.id === action.payload.id);
        state.list[idx] = action.payload;
      })
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.list = state.list.filter(s => s.id !== action.payload);
      });
  },
});

export default studentsSlice.reducer;
