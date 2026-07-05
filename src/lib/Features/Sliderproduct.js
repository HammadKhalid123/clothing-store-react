import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sliderlist: [],
};

const Sliderslice = createSlice({
  name: "Sliderslice",
  initialState,
  reducers: {
    setProductslider: (state, action) => {
  
      if (action.payload) {
        state.sliderlist = action.payload;
      } else {
        console.error("❌ Redux Reducer Me Undefined Data Aaya!");
      }
    },
  },
});

export const { setProductslider } = Sliderslice.actions; // Fixed: Use actions, not state
export default Sliderslice.reducer;
