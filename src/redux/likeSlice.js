import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  likedItems: JSON.parse(localStorage.getItem("likes")) || [],
};

const likeSlice = createSlice({
  name: "likes",
  initialState,
  reducers: {
    toggleLike: (state, action) => {
      const id = action.payload;
      if (state.likedItems.includes(id)) {
        state.likedItems = state.likedItems.filter((x) => x !== id);
      } else {
        state.likedItems.push(id);
      }
      localStorage.setItem("likes", JSON.stringify(state.likedItems));
    },
  },
});

export const { toggleLike } = likeSlice.actions;
export default likeSlice.reducer;
