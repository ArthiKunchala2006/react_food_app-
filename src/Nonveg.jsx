// Importing React to create the Nonveg component.
import React from "react";

// Importing the CSS file to style the Non-Veg page.
import "./Nonveg.css";

// Importing useDispatch from React Redux.
// It is used to send actions to the Redux store.
import { useDispatch } from "react-redux";

// Importing addToCart action from CartSlice.
// This action is used to add products to the shopping cart.
import { addToCart } from "./CartSlice";

// Importing the CSS file required for React Toastify notifications.
import 'react-toastify/dist/ReactToastify.css';

// Importing toast to display notification messages.
// Importing ToastContainer to show notifications on the webpage.
import { toast, ToastContainer } from "react-toastify";


// Creating the Nonveg component.
function Nonveg() {

  // Creating an array of objects containing all non-vegetarian products.
  const nonVegetables = [
    {
      id: 21, // Unique ID of the product.
      name: "Chicken", // Name of the product.
      price: 220, // Price of the product.
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500" // Image of the product.
    },
    {
      id: 22,
      name: "Mutton",
      price: 750,
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
    },
    {
      id: 23,
      name: "Fish",
      price: 180,
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    },
    {
      id: 24,
      name: "Prawns",
      price: 350,
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
    },
    {
      id: 25,
      name: "Eggs",
      price: 70,
      image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500"
    },
    {
      id: 26,
      name: "Crab",
      price: 450,
      image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500"
    },
    {
      id: 27,
      name: "Chicken Wings",
      price: 250,
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500"
    },
    {
      id: 28,
      name: "Salmon Fish",
      price: 550,
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500"
    },
    {
      id: 29,
      name: "Duck Meat",
      price: 400,
      image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500"
    },
    {
      id: 30,
      name: "Chicken Breast",
      price: 280,
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
      id: 31,
      name: "Squid",
      price: 320,
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    },
    {
      id: 32,
      name: "Turkey",
      price: 500,
      image: "https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=500"
    },
    {
      id: 33,
      name: "Rohu Fish",
      price: 200,
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    },
    {
      id: 34,
      name: "Boiled Eggs",
      price: 80,
      image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500"
    },
    {
      id: 35,
      name: "Lobster",
      price: 900,
      image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500"
    },
    {
      id: 36,
      name: "Chicken Drumsticks",
      price: 260,
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500"
    },
    {
      id: 37,
      name: "Pomfret Fish",
      price: 400,
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500"
    },
    {
      id: 38,
      name: "Keema",
      price: 300,
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
    },
    {
      id: 39,
      name: "Chicken Liver",
      price: 150,
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
      id: 40,
      name: "Fish Fillet",
      price: 350,
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    }
  ];


  // Creating dispatch to send actions to the Redux store.
  let dispatch = useDispatch();


  // Returning the complete Non-Veg page layout.
  return (

    // Main container that holds all non-vegetarian product cards.
    <div className="nonveg-container">


      {/* ToastContainer displays notification messages at the top-center.
          autoClose={5000} means notifications disappear after 5 seconds. */}
      <ToastContainer position="top-center" autoClose={5000} />


      {/* Container used to display all product cards in a grid layout. */}
      <div className="nonveg-grid">


        {/* map() loops through the nonVegetables array.
            It creates a separate product card for every product. */}
        {nonVegetables.map((item) => (


          // Creating one product card using the current product details.
          // key={item.id} helps React identify each product uniquely.
          <div className="nonveg-card" key={item.id}>


            {/* Container used to display the product image and Fresh badge. */}
            <div className="nonveg-image">

              {/* Displays the image of the current product.
                  item.image contains the image URL.
                  item.name provides alternative text for the image. */}
              <img src={item.image} alt={item.name} />

              {/* Displays a Fresh label on the product image. */}
              <span className="nonveg-badge">Fresh</span>

            </div>


            {/* Container holding the product name, description and price. */}
            <div className="nonveg-details">


              {/* Displays the name of the current product. */}
              <h3>{item.name}</h3>


              {/* Displays a short description below the product name. */}
              <p>Fresh and Quality Products</p>


              {/* Footer section containing the product price and Add to Cart button. */}
              <div className="nonveg-footer">


                {/* Displays the price of the current product with the rupee symbol. */}
                <h3>₹{item.price}</h3>


                {/* Add to Cart button.
                    When clicked, it performs two actions:
                    1. Adds the selected product to the Redux cart.
                    2. Displays a success notification. */}
                <button
                  onClick={() => {

                    // Sending the addToCart action to Redux with the selected product details.
                    dispatch(addToCart(item));

                    // Displaying a success message after adding the product to the cart.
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


// Exporting the Nonveg component so it can be imported and used in App.jsx.
export default Nonveg;
