// Importing configureStore from Redux Toolkit.
// It is used to create and configure the Redux store easily.
import { configureStore } from "@reduxjs/toolkit";

// Importing the cart reducer from CartSlice.js.
// This reducer manages all shopping cart operations.
import cartReducers from "./CartSlice";


// Creating the Redux store using configureStore().
const store = configureStore({

    // reducer is used to combine all reducers in the application.
    reducer: {

        // cart is the name of the state stored in Redux.
        // cartReducers manages the cart data and cart-related actions.
        cart: cartReducers

    }

});


// Exporting the store so it can be imported and used in main.jsx.
export default store;
