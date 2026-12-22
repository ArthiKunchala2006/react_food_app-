// Importing React to create the Veg component.
import React from "react";

// Importing the CSS file to style the Vegetables page.
import "./Veg.css";

// Importing useDispatch from React Redux.
// It helps to send actions to the Redux store.
import { useDispatch } from "react-redux";

// Importing addToCart action from CartSlice.js.
// This action is used to add selected vegetables to the shopping cart.
import { addToCart } from "./CartSlice";

// Importing the CSS file required for React Toastify notifications.
import 'react-toastify/dist/ReactToastify.css';

// Importing toast to display notification messages.
// Importing ToastContainer to show notifications on the webpage.
import { toast, ToastContainer } from "react-toastify";


// Creating the Veg component.
function Veg() {

  // Creating an array of objects containing all vegetable details.
  const vegetables = [

    // Each object represents one vegetable.
    // id is the unique product ID.
    // name is the vegetable name.
    // price is the vegetable price.
    // image contains the vegetable image URL.

    { id: 1, name: "Tomato", price: 30, image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500" },

    { id: 2, name: "Potato", price: 35, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500" },

    { id: 3, name: "Onion", price: 40, image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500" },

    { id: 4, name: "Carrot", price: 50, image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500" },

    { id: 5, name: "Broccoli", price: 80, image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500" },

    { id: 6, name: "Cabbage", price: 35, image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500" },

    { id: 7, name: "Cauliflower", price: 45, image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=500" },

    { id: 8, name: "Capsicum", price: 60, image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500" },

    { id: 9, name: "Green Chilli", price: 20, image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=500" },

    { id: 10, name: "Cucumber", price: 30, image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500" },

    { id: 11, name: "Brinjal", price: 40, image: "https://images.unsplash.com/photo-1654768800469-0c5e92d91e91?w=500" },

    { id: 12, name: "Spinach", price: 25, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500" },

    { id: 13, name: "Beetroot", price: 35, image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=500" },

    { id: 14, name: "Radish", price: 30, image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500" },

    { id: 15, name: "Ladies Finger", price: 45, image: "https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=500" },

    { id: 16, name: "Pumpkin", price: 40, image: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=500" },

    { id: 17, name: "Green Peas", price: 55, image: "https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=500" },

    { id: 18, name: "Garlic", price: 70, image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=500" },

    { id: 19, name: "Ginger", price: 40, image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f3?w=500" },

    { id: 20, name: "Sweet Corn", price: 50, image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=500" }

  ];


  // Creating dispatch to send actions to the Redux store.
  let dispatch = useDispatch();


  // Returning the complete Vegetables page layout.
  return (

    // Main container that holds all vegetable product cards.
    <div className="veg-container">


      {/* ToastContainer displays notification messages at the top-center.
          autoClose={5000} means notifications disappear after 5 seconds. */}
      <ToastContainer position="top-center" autoClose={5000} />


      {/* Container used to display all vegetable cards in a grid layout. */}
      <div className="veg-grid">


        {/* map() loops through the vegetables array.
            It creates a separate product card for every vegetable. */}
        {vegetables.map((item) => (


          // Creating one vegetable card using the current product details.
          // key={item.id} gives every card a unique key.
          <div className="veg-card" key={item.id}>


            {/* Container used to display the vegetable image and Fresh badge. */}
            <div className="veg-image">


              {/* Displays the image of the current vegetable.
                  item.image contains the image URL.
                  item.name provides alternative text for the image. */}
              <img src={item.image} alt={item.name} />


              {/* Displays a Fresh label on the vegetable image. */}
              <span className="fresh-badge">Fresh</span>


            </div>


            {/* Container holding the vegetable name, quantity and price. */}
            <div className="veg-details">


              {/* Displays the name of the current vegetable. */}
              <h3>{item.name}</h3>


              {/* Displays the quantity of the vegetable.
                  Currently, quantity is not defined in your vegetable objects,
                  so this paragraph will appear empty. */}
              <p>{item.quantity}</p>


              {/* Footer section containing the vegetable price and Add to Cart button. */}
              <div className="veg-footer">


                {/* Displays the vegetable price with the rupee symbol. */}
                <h3>₹{item.price}</h3>


                {/* Add to Cart button.
                    When clicked, it performs two actions:
                    1. Adds the selected vegetable to the Redux cart.
                    2. Displays a success notification. */}
                <button
                  onClick={() => {

                    // Sending the addToCart action to Redux with the selected vegetable details.
                    dispatch(addToCart(item));

                    // Displaying a success message after adding the vegetable to the cart.
                    toast.success(`Product ${item.name} added to cart successfully!`);

                  }}
                >
                  Add to Cart
                </button>


              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}


// Exporting the Veg component so it can be imported and used in App.jsx.
export default Veg;
