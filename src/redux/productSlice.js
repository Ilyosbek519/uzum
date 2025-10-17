import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'


export const fetchProducts = createAsyncThunk('products/fetch', async () => {
const res = await axios.get('https://jsonbek.uz/api/products?style=comedy')
return res.data
})


const productSlice = createSlice({
name: 'products',
initialState: { items: [], status: 'idle', error: null },
reducers: {},
extraReducers: (builder) => {
builder
.addCase(fetchProducts.pending, (state) => { state.status = 'loading' })
.addCase(fetchProducts.fulfilled, (state, action) => { state.items = action.payload; state.status = 'succeeded' })
.addCase(fetchProducts.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message })
}
})


export default productSlice.reducer