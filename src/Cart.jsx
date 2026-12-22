// Importing React to create the Cart component.
import React from "react";

// Importing useSelector to get cart data from Redux.
// Importing useDispatch to send actions to the Redux store.
import { useSelector, useDispatch } from "react-redux";

// Importing cart actions to clear, increase, decrease and remove products.
import { clearCart, decrementCart, incrementCart, removeFromCart } from "./CartSlice";

// Importing the CSS file to style the Cart page.
import "./Cart.css";

// Importing ToastContainer to display notification messages.
import { ToastContainer } from "react-toastify";

// Importing toast to show success and error notifications.
import { toast } from "react-toastify";

// Importing QRCode to generate a QR code for UPI payment.
import {QRCode} from "react-qr-code";


// Creating the Cart component.
function Cart() {

  // Getting all cart items from the Redux store.
  // If the cart is empty or undefined, an empty array is used.
  let cartItems = useSelector((globalState) => globalState.cart || []);

  // Calculating the total cart amount.
  // reduce() adds the price multiplied by quantity for every product.
  let totalAmount = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity), 0
  );

  // Creating dispatch to send cart actions to the Redux store.
  let dispatch = useDispatch();


  // Returning the complete Cart page layout.
  return (

    // Main container that holds all the cart details.
    <div className="cart-container">


      {/* Main heading of the shopping cart page. */}
      <h1>🛒 My Cart Details</h1>


      {/* Displays notification messages in the top-right corner.
          Notifications automatically disappear after 5 seconds. */}
      <ToastContainer position="top-right" autoClose={5000} />


      {/* Clear Cart button removes all products from the cart.
          dispatch(clearCart()) sends the clearCart action to Redux.
          toast.error() displays a notification after clicking the button. */}
      <button onClick={() => {
        dispatch(clearCart());
        toast.error(`Cart Clear....!`);
      }}>
        Clear Cart
      </button>


      {/* Checking whether the cart contains any products. */}
      {cartItems.length === 0 ? (

        // If there are no products, display an empty cart message.
        <h2>Your Cart is Empty!</h2>

      ) : (

        // If products are available, map() displays each product separately.
        cartItems.map((item) => (

          // Creating a separate cart item card for each product.
          // key={item.id} helps React identify each product.
          <div className="cart-item" key={item.id}>


            {/* Displaying the name of the current product. */}
            <h3>Product Name: {item.name}</h3>


            {/* Displaying the price of one product. */}
            <h3>Price: ₹{item.price}</h3>


            {/* Displaying how many units of this product are in the cart. */}
            <h3>Quantity: {item.quantity}</h3>


            {/* Calculating and displaying the total price of this product.
                Total price = Product price × Product quantity. */}
            <h3>
              Total Price: ₹{item.price * item.quantity}
            </h3>


            {/* Remove button removes the selected product from the cart.
                dispatch(removeFromCart(item)) sends the remove action to Redux.
                toast.error() displays a notification after removing the product. */}
            <button onClick={() => {
              dispatch(removeFromCart(item));
              toast.error(`Product ${item.name} removed from cart successfully!`);
            }}>
              Remove
            </button>


            {/* Plus button increases the quantity of the selected product by one.
                dispatch(incrementCart(item)) sends the increment action to Redux.
                toast.error() displays a notification after increasing the quantity. */}
            <button onClick={() => {
              dispatch(incrementCart(item));
              toast.error(`Product ${item.name} Increment to cart successfully!`);
            }}>
              +
            </button>


            {/* Minus button decreases the quantity of the selected product by one.
                dispatch(decrementCart(item)) sends the decrement action to Redux.
                toast.error() displays a notification after decreasing the quantity. */}
            <button onClick={() => {
              dispatch(decrementCart(item));
              toast.error(`Product ${item.name} Decrement from cart successfully!`);
            }}>
              -
            </button>

          </div>

        ))

      )}


      {/* Displaying the final amount of all products in the cart. */}
      <h1>The total Amount {totalAmount}</h1>


      {/* Generating a QR code containing UPI payment details.
          pa = UPI ID of the receiver.
          pn = Name of the receiver.
          am = Total cart amount formatted to two decimal places.
          cu = Currency used for payment (INR).
          Customers can scan this QR code using a UPI payment application. */}
      <QRCode
        value={`upi://pay?pa=7386965142@ibl&pn=Arthi&am=${totalAmount.toFixed(2)}&cu=INR`}
      />

    </div>
  );
}


// Exporting the Cart component so it can be imported and used in other files.
export default Cart;
