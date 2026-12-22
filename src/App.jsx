// Importing BrowserRouter, Link, Route, Routes and useLocation from React Router.
// These are used to navigate between different pages without refreshing the website.
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";

// Importing all the page components used in our website.
import Home from "./Home.jsx";
import Veg from "./Veg.jsx";
import Nonveg from "./Nonveg.jsx";
import Aboutus from "./Aboutus.jsx";
import Cart from "./Cart.jsx";

// Importing useSelector from Redux to access data from the Redux store.
import { useSelector } from "react-redux";

// Importing the CSS file to apply styles to the App component.
import "./App.css";

// Importing Register and Login page components.
import Register from "./Register.jsx";
import Login from "./Login.jsx";


// Creating a separate Navbar component for the website navigation bar.
function Navbar() {

  // Getting the cart items from the Redux store.
  // state.cart contains all the products added to the cart.
  const cartItems = useSelector((state) => state.cart);

  // Getting the current URL path to identify which page the user is viewing.
  const location = useLocation();

  // Getting the logged-in user details from localStorage.
  // JSON.parse converts the stored JSON string into a JavaScript object.
  let user = JSON.parse(localStorage.getItem("loggedInUser"));


  // Creating a function to log out the currently logged-in user.
  let logoutLogics = () => {

    // Removing the logged-in user's details from localStorage.
    localStorage.removeItem("loggedInUser");

    // Reloading the page to update the navbar after logout.
    window.location.reload();
  }


  // Returning the navigation bar layout.
  return (

    // Header contains the complete navigation bar.
    <header className="main-navbar">

      {/* Website logo. Clicking it takes the user to the Home page. */}
      <Link to="/home" className="nav-logo">
        Fresh<span>Mart</span>
      </Link>


      {/* Contains all the navigation links and user-related options. */}
      <nav className="nav-menu">


        {/* Home link. Adds the active class when the Home page is open. */}
        <Link
          to="/home"
          className={location.pathname === "/home" ? "active" : ""}
        >
          Home
        </Link>


        {/* Veg link. Adds the active class when the Vegetables page is open. */}
        <Link
          to="/veg"
          className={location.pathname === "/veg" ? "active" : ""}
        >
          Veg
        </Link>


        {/* Non-Veg link. Adds the active class when the Non-Veg page is open. */}
        <Link
          to="/nonveg"
          className={location.pathname === "/nonveg" ? "active" : ""}
        >
          Non-Veg
        </Link>


        {/* About Us link. Highlights the link when the About Us page is open. */}
        <Link
          to="/aboutus"
          className={location.pathname === "/aboutus" ? "active" : ""}
        >
          About Us
        </Link>


        {/* Cart link. Displays the total number of products added to the cart. */}
        <Link
          to="/cart"
          className={location.pathname === "/cart" ? "active cart-link" : "cart-link"}
        >
          🛒 Cart ({cartItems.length})
        </Link>


        {/* Register link. Takes new users to the registration page. */}
        <Link
          to="/register"
          className={location.pathname === "/register" ? "active" : ""}
        >
          Register
        </Link>


        {/* Checking whether a user is already logged in. */}
        {user ? (

          // If a user is logged in, display their username and Logout button.
          <>
            {/* Displays only the part of the email before the @ symbol. */}
            <span>Welcome {user.email?.split('@')[0]}</span>

            {/* Calls the logout function when the user clicks Logout. */}
            <button onClick={logoutLogics}>Logout</button>
          </>

        ) : (

          // If no user is logged in, display the Login link.
          <Link to="/login" className="nav-link">
            <span>Login</span>
          </Link>

        )}

      </nav>

    </header>
  );
}


// Creating the main App component.
// This component manages the website routing and page navigation.
function App() {

  // Returning the complete application layout.
  return (

    // BrowserRouter enables navigation between pages using the browser URL.
    <BrowserRouter>


      {/* Displaying the Navbar on all pages of the website. */}
      <Navbar />


      {/* Routes contains all the page paths available in our website. */}
      <Routes>

        {/* When the user visits the root URL (/), display the Home page. */}
        <Route path="/" element={<Home />} />

        {/* When the user visits /home, display the Home page. */}
        <Route path="/home" element={<Home />} />

        {/* When the user visits /veg, display the Vegetables page. */}
        <Route path="/veg" element={<Veg />} />

        {/* When the user visits /nonveg, display the Non-Veg page. */}
        <Route path="/nonveg" element={<Nonveg />} />

        {/* When the user visits /aboutus, display the About Us page. */}
        <Route path="/aboutus" element={<Aboutus />} />

        {/* When the user visits /cart, display the Shopping Cart page. */}
        <Route path="/cart" element={<Cart />} />

        {/* When the user visits /Register, display the Registration page. */}
        <Route path="/Register" element={<Register />} />

        {/* When the user visits /login, display the Login page. */}
        <Route path="/login" element={<Login />} />

      </Routes>

    </BrowserRouter>
  );
}


// Exporting the App component so it can be used in the main application file.
export default App;
