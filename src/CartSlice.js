// Importing createSlice from Redux Toolkit.
// createSlice is used to create a Redux slice with actions and reducers.
import { createSlice } from "@reduxjs/toolkit";


// Creating a cart slice to manage all shopping cart operations.
let cartSlice = createSlice({

    // Giving a name to this Redux slice.
    name: "cart",

    // Initial state is an empty array because no products are added initially.
    initialState: [],

    // Reducers contain functions that define how the cart data should change.
    reducers: {

        // ADD TO CART: This function adds a product to the shopping cart.
        addToCart: (state, action) => {

            // Checking whether the selected product already exists in the cart.
            // find() searches for a product with the same name.
            let existingItem = state.find(
                item => item.name === action.payload.name
            );

            // Checking whether the product is already available in the cart.
            if (existingItem) {

                // If the product already exists, increase its quantity by one.
                existingItem.quantity += 1;

            }
            else {

                // If the product is not available, create a new product object.
                // Spread operator (...) copies all product details from action.payload.
                // quantity: 1 sets the initial quantity of the new product to one.
                let finalObject = {
                    ...action.payload,
                    quantity: 1
                };

                // Adding the new product object to the cart array.
                state.push(finalObject);
            }
        },


        // REMOVE FROM CART: This function removes a selected product completely.
        removeFromCart: (state, action) => {

            // Finding the position of the selected product in the cart.
            let itemindex = state.findIndex(
                (item) => item.name === action.payload.name
            );

            // Checking whether the product exists in the cart.
            // findIndex() returns -1 if the product is not found.
            if (itemindex != -1) {

                // Removing one product from the cart using its array position.
                state.splice(itemindex, 1);
            }
        },


        // INCREMENT CART: This function increases the quantity of a product.
        incrementCart: (state, action) => {

            // Searching for the selected product using its name.
            let item = state.find(
                (item) => item.name === action.payload.name
            );

            // Checking whether the product exists in the cart.
            if (item) {

                // Increasing the product quantity by one.
                item.quantity += 1;
            }
        },


        // DECREMENT CART: This function decreases the quantity of a product.
        decrementCart: (state, action) => {

            // Finding the position of the selected product in the cart.
            let itemindex = state.findIndex(
                (item) => item.name === action.payload.name
            );

            // Checking whether the product exists in the cart.
            if (itemindex !== -1) {

                // Checking whether the quantity is greater than one.
                if (state[itemindex].quantity > 1) {

                    // If quantity is greater than one, decrease it by one.
                    state[itemindex].quantity -= 1;

                }
                else {

                    // If quantity is one, remove the product from the cart.
                    state.splice(itemindex, 1);
                }
            }
        },


        // CLEAR CART: This function removes all products from the shopping cart.
        clearCart: (state) => (

            // Returning an empty array to make the cart completely empty.
            state = []
        )

    }
});


// Exporting all the actions so they can be used in other components.
// These actions are called using dispatch().
export const {
    addToCart,
    removeFromCart,
    incrementCart,
    decrementCart,
    clearCart
} = cartSlice.actions;


// Exporting the cart reducer.
// This reducer is imported into the Redux store to manage cart data.
export default cartSlice.reducer;
