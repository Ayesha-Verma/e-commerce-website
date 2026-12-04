import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        // 1. Add to cart
        addToCart: (state, action) =>
        {
            const product = action.payload;
            const existingItem = state.items.find((item) => item.id === product.id);
            if(existingItem)
            {
                existingItem.quantity += 1;
            }
            else
            {
                state.items.push({...product, quantity: 1});
            }
        },

        //2. Remove item from cart
        removeFromCart: (state, action) =>
        {
            const id = action.payload;
            state.items = state.items.filter((item) => item.id !== id);
        },

        //3. Increase quantity
        increaseQuantity : (state, action) =>
        {
            const id = action.payload;
            const item = state.items.find((item) => item.id === id);
            if(item)
            {
                item.quantity += 1;
            }
        },

        //4. Decrease Quantity
        decreaseQuantity : (state, action) =>
        {
            const id = action.payload;
            const item = state.items.find((item) => item.id  === id);
            if(item && item.quantity > 1)
            {
                item.quantity -= 1;
            }
        },
    },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity} = cartSlice.actions;
export default cartSlice.reducer;