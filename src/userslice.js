import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    name: "",
    email: "",  
  },
    adduser: (state, action) => {
      state.push(action.payload)
     
    },
    updateuser: (state,action) => {
    const { id, name,email} = action.payload;
    const existingUser = state.find(user => user.id === id);
    if (existingUser) {
      existingUser.name = name;
      existingUser.email = email;
    }
  },
  deleteuser: (state, action) => {
    const id = action.payload;
    return state.filter(user => user.id !== id);
  }
});

export const { adduser, updateuser, deleteuser } = userSlice.actions;
export default userSlice.reducer;