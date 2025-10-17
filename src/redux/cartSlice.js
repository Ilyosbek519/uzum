import { createSlice } from '@reduxjs/toolkit'


const saved = JSON.parse(localStorage.getItem('uzum_cart') || '[]')


const cartSlice = createSlice({
name: 'cart',
initialState: { items: saved },
reducers: {
addToCart(state, action) {
const existing = state.items.find(i => i.id === action.payload.id)
if (existing) existing.qty += 1
else state.items.push({ ...action.payload, qty: 1 })
localStorage.setItem('uzum_cart', JSON.stringify(state.items))
},
removeFromCart(state, action) {
state.items = state.items.filter(i => i.id !== action.payload)
localStorage.setItem('uzum_cart', JSON.stringify(state.items))
},
decreaseQty(state, action) {
const it = state.items.find(i => i.id === action.payload)
if (!it) return
it.qty -= 1
if (it.qty <= 0) state.items = state.items.filter(i => i.id !== action.payload)
localStorage.setItem('uzum_cart', JSON.stringify(state.items))
},
clearCart(state) { state.items = []; localStorage.setItem('uzum_cart', JSON.stringify(state.items)) }
}
})


export const { addToCart, removeFromCart, decreaseQty, clearCart } = cartSlice.actions
export default cartSlice.reducer