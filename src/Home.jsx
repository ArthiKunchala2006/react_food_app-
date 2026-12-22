// Importing React and useState from React.
// useState is used to store and update the search input value.
import React, { useState } from "react";

// Importing useNavigate to move between pages.
// Importing Link to navigate to other pages without refreshing the website.
import { useNavigate, Link } from "react-router-dom";

// Importing the CSS file to style the Home page.
import "./Home.css";


// Creating the Home component.
function Home() {

  // Creating a search state to store what the user types in the search box.
  // Initially, the search box will be empty.
  const [search, setSearch] = useState("");


  // Creating useNavigate to move the user to different pages.
  const navigate = useNavigate();


  // Creating a function to navigate to the given page.
  const goTo = (path) => {
    navigate(path);
  };


  // Storing the main product categories in an array of objects.
  const categories = [
    {
      name: "Fresh Vegetables", // Name of the vegetable category.
      description: "Farm fresh vegetables for your family", // Short description of the category.
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&auto=format&fit=crop", // Image displayed for vegetables.
      path: "/veg", // Page to open when the user clicks the button.
      button: "Explore Vegetables", // Text displayed on the category button.
      className: "home-veg" // CSS class used to style the vegetable category card.
    },
    {
      name: "Fresh Non-Veg", // Name of the non-vegetarian category.
      description: "Quality meat, fish and seafood", // Short description of the category.
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=700&auto=format&fit=crop", // Image displayed for non-veg products.
      path: "/nonveg", // Page to open when the user clicks the button.
      button: "Explore Non-Veg", // Text displayed on the category button.
      className: "home-nonveg" // CSS class used to style the non-veg category card.
    }
  ];


  // Storing popular product categories with their images and page links.
  const popular = [
    {
      name: "Vegetables", // Name of the popular category.
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop", // Image of vegetables.
      path: "/veg" // Opens the vegetable page.
    },
    {
      name: "Chicken", // Name of the popular product.
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&auto=format&fit=crop", // Image of chicken.
      path: "/nonveg" // Opens the non-veg page.
    },
    {
      name: "Fresh Fish", // Name of the popular product.
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500&auto=format&fit=crop", // Image of fresh fish.
      path: "/nonveg" // Opens the non-veg page.
    },
    {
      name: "Fresh Greens", // Name of the popular category.
      image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&auto=format&fit=crop", // Image of fresh leafy greens.
      path: "/veg" // Opens the vegetable page.
    }
  ];


  // Creating a function to handle the search form submission.
  const handleSearch = (e) => {

    // Preventing the page from refreshing when the search form is submitted.
    e.preventDefault();


    // Converting the search text into lowercase and removing extra spaces.
    // This makes searching easier without worrying about capital letters.
    const value = search.toLowerCase().trim();


    // If the search box is empty, stop the function.
    if (!value) return;


    // Checking whether the search text contains any non-vegetarian product names.
    if (
      ["chicken", "mutton", "fish", "prawns", "crab", "egg", "meat"].some(
        word => value.includes(word)
      )
    ) {

      // If a non-veg product name is found, open the Non-Veg page.
      goTo("/nonveg");

    } else {

      // If no non-veg product name is found, open the Vegetables page.
      goTo("/veg");
    }
  };


  // Returning the complete Home page layout.
  return (

    // Main container that holds all sections of the Home page.
    <div className="hm-page">


      {/* NAVBAR: Displays the website logo and delivery location. */}

      {/* Header contains the navigation bar of the Home page. */}
      <header className="hm-navbar">

        {/* Inner container used to arrange navbar items. */}
        <div className="hm-nav-inner">

          {/* Website logo. Clicking it takes the user to the Home page. */}
          <Link to="/home" className="hm-logo">
            TagoreVeera's <span>Fresh Mart</span>

            {/* Small tagline displayed below the website name. */}
            <small>FRESHNESS YOU CAN TRUST</small>
          </Link>


          {/* Displays the delivery location information. */}
          <div className="hm-location">

            {/* Small text indicating delivery information. */}
            <span>DELIVERING TO</span>

            {/* Displays the delivery location name. */}
            <strong>Your Location</strong>

          </div>

        </div>

      </header>


      {/* HERO SECTION: Main welcome section displayed at the top of the Home page. */}

      <section className="hm-hero">

        {/* Adds a dark overlay over the background image to make text readable. */}
        <div className="hm-hero-overlay"></div>


        {/* Contains the main heading, description and shopping buttons. */}
        <div className="hm-hero-content">

          {/* Small heading displayed above the main title. */}
          <span className="hm-hero-label">
            YOUR DAILY FRESH MARKET
          </span>


          {/* Main welcome heading of the Home page. */}
          <h1>
            Fresh Food.
            <br /> {/* Moves Healthy Life to the next line. */}
            Healthy Life.
          </h1>


          {/* Short introduction about the products and delivery service. */}
          <p>
            Discover farm-fresh vegetables and quality
            non-veg products. Everything you need,
            delivered right to your doorstep.
          </p>


          {/* Container holding the main shopping buttons. */}
          <div className="hm-hero-buttons">

            {/* Button that takes the user to the vegetable shopping page. */}
            <button onClick={() => goTo("/veg")}>
              Start Shopping →
            </button>


            {/* Button that takes the user to the non-veg shopping page. */}
            <button
              className="hm-outline-btn"
              onClick={() => goTo("/nonveg")}
            >
              Explore Non-Veg
            </button>

          </div>


          {/* Displays small messages showing the benefits of our store. */}
          <div className="hm-trust">
            <span>✓ Fresh Products</span>
            <span>✓ Quality Assured</span>
            <span>✓ Easy Shopping</span>
          </div>

        </div>

      </section>


      {/* SEARCH SECTION: Allows users to search for products. */}

      <section className="hm-search-section">

        {/* Contains the search heading and search form. */}
        <div className="hm-search-content">

          {/* Displays the search section heading and description. */}
          <div>

            {/* Small heading asking what the customer wants. */}
            <span>WHAT ARE YOU LOOKING FOR?</span>

            {/* Main heading of the search section. */}
            <h2>Find your fresh favourites</h2>

          </div>


          {/* Search form. handleSearch() runs when the user submits the form. */}
          <form className="hm-search" onSubmit={handleSearch}>

            {/* Displays a search icon beside the input box. */}
            <span className="hm-search-icon">⌕</span>


            {/* Input box where users can type product names.
                value connects the input with the search state.
                onChange updates the search state whenever the user types. */}
            <input
              type="text"
              placeholder="Search vegetables, chicken, fish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />


            {/* Displays the clear button only when the search box has some text. */}
            {search && (

              // Button that clears the search input when clicked.
              <button
                type="button"
                className="hm-clear"
                onClick={() => setSearch("")}
              >
                ✕
              </button>

            )}


            {/* Submit button that runs the handleSearch function. */}
            <button type="submit" className="hm-search-btn">
              Search
            </button>

          </form>

        </div>

      </section>


      {/* CATEGORY SECTION: Displays the main shopping categories. */}

      <section className="hm-category-section">

        {/* Contains the heading and description of the category section. */}
        <div className="hm-heading">

          <div>

            {/* Small heading describing the category section. */}
            <span>SHOP BY CATEGORY</span>

            {/* Main heading of the category section. */}
            <h2>What would you like today?</h2>

            {/* Short description about the available categories. */}
            <p>Fresh products selected for your everyday needs.</p>

          </div>

        </div>


        {/* Displays all category cards in a grid layout. */}
        <div className="hm-category-grid">

          {/* map() loops through the categories array and creates a card for each category. */}
          {categories.map((item, index) => (

            // Creating a separate card for each category.
            // item contains the current category details.
            // index provides a unique position for the React key.
            <div
              className={`hm-category-card ${item.className}`}
              key={index}
            >

              {/* Displays the image of the current category. */}
              <img src={item.image} alt={item.name} />


              {/* Contains the category title, description and button. */}
              <div className="hm-category-content">

                {/* Small label displayed above the category name. */}
                <span>FRESH COLLECTION</span>

                {/* Displays the current category name. */}
                <h2>{item.name}</h2>

                {/* Displays the description of the current category. */}
                <p>{item.description}</p>

                {/* Button that opens the corresponding category page. */}
                <button onClick={() => goTo(item.path)}>
                  {item.button} →
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* OFFER BANNER: Displays a promotional message about Fresh Mart. */}

      <section className="hm-offer-section">

        {/* Contains the promotional heading, description and button. */}
        <div className="hm-offer-content">

          {/* Small label introducing the special offer section. */}
          <span>FRESH MART SPECIAL</span>

          {/* Main promotional heading. */}
          <h2>
            Fresh Choices.
            <br /> {/* Moves Better Prices to the next line. */}
            Better Prices.
          </h2>

          {/* Short message encouraging customers to shop. */}
          <p>
            Shop your daily essentials and enjoy
            great value on fresh products.
          </p>

          {/* Button that takes the user to the vegetable shopping page. */}
          <button onClick={() => goTo("/veg")}>
            Shop Fresh Products →
          </button>

        </div>


        {/* Displays an image beside the promotional content. */}
        <div className="hm-offer-image">

          {/* Image representing fresh vegetables in a market. */}
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop"
            alt="Fresh market vegetables"
          />

        </div>

      </section>


      {/* POPULAR PRODUCTS: Displays popular product categories available in the store. */}

      <section className="hm-popular-section">

        {/* Heading and description of the popular categories section. */}
        <div className="hm-heading">

          <div>

            {/* Small heading introducing the store categories. */}
            <span>EXPLORE OUR STORE</span>

            {/* Main heading of the popular products section. */}
            <h2>Popular Categories</h2>

            {/* Short description of the available products. */}
            <p>Discover fresh products from our store.</p>

          </div>

        </div>


        {/* Displays all popular product cards in a grid layout. */}
        <div className="hm-popular-grid">

          {/* map() loops through the popular array and creates a card for each item. */}
          {popular.map((item, index) => (

            // Creating one clickable card for each popular category.
            <div
              className="hm-popular-card"
              key={index}

              // Opens the corresponding product page when the card is clicked.
              onClick={() => goTo(item.path)}
            >

              {/* Container displaying the current product image. */}
              <div className="hm-popular-image">

                {/* Displays the image and alternative text for the product. */}
                <img src={item.image} alt={item.name} />

              </div>

              {/* Displays the current product category name. */}
              <h3>{item.name}</h3>

              {/* Displays a message encouraging the user to explore the category. */}
              <span>Explore Now →</span>

            </div>

          ))}

        </div>

      </section>


      {/* WHY CHOOSE US: Displays the main benefits of shopping at Fresh Mart. */}

      <section className="hm-benefits">

        {/* Heading of the benefits section. */}
        <div className="hm-heading">

          {/* Small heading displaying the brand name. */}
          <span>WHY FRESH MART</span>

          {/* Main heading of the benefits section. */}
          <h2>Shopping Made Simple</h2>

        </div>


        {/* Displays the benefits in a grid layout. */}
        <div className="hm-benefit-grid">


          {/* First benefit card describing fresh product quality. */}
          <div className="hm-benefit">

            {/* Plant emoji representing freshness. */}
            <div>🌱</div>

            {/* Benefit heading. */}
            <h3>Fresh Quality</h3>

            {/* Short description of the benefit. */}
            <p>Fresh products for your everyday meals.</p>

          </div>


          {/* Second benefit card describing the delivery service. */}
          <div className="hm-benefit">

            {/* Delivery truck emoji representing home delivery. */}
            <div>🚚</div>

            {/* Benefit heading. */}
            <h3>Home Delivery</h3>

            {/* Short description of the benefit. */}
            <p>Get your shopping delivered to your doorstep.</p>

          </div>


          {/* Third benefit card describing the importance of product quality. */}
          <div className="hm-benefit">

            {/* Heart emoji representing customer care and quality. */}
            <div>💚</div>

            {/* Benefit heading. */}
            <h3>Quality First</h3>

            {/* Short description of the benefit. */}
            <p>We care about the quality of every product.</p>

          </div>

        </div>

      </section>


      {/* FOOTER: Displays brand information, website links and product details. */}

      <footer className="hm-footer">

        {/* Main footer container holding all footer information. */}
        <div className="hm-footer-main">


          {/* First footer section displaying the brand name and description. */}
          <div className="hm-footer-brand">

            {/* Website name displayed in the footer. */}
            <h2>TagoreVeera's <span>Fresh Mart</span></h2>

            {/* Short description about the store. */}
            <p>
              Your everyday destination for fresh
              vegetables and quality non-veg products.
            </p>

          </div>


          {/* Second footer section containing navigation links. */}
          <div className="hm-footer-links">

            {/* Heading of the navigation links section. */}
            <h3>Quick Links</h3>

            {/* Link to the Home page. */}
            <Link to="/home">Home</Link>

            {/* Link to the Vegetables page. */}
            <Link to="/veg">Vegetables</Link>

            {/* Link to the Non-Veg page. */}
            <Link to="/nonveg">Non-Veg</Link>

            {/* Link to the About Us page. */}
            <Link to="/aboutus">About Us</Link>

          </div>


          {/* Third footer section displaying the available product categories. */}
          <div className="hm-footer-links">

            {/* Heading of the product information section. */}
            <h3>Our Store</h3>

            {/* Displays the main products available in our store. */}
            <p>Fresh Vegetables</p>
            <p>Fresh Meat</p>
            <p>Fish & Seafood</p>

          </div>

        </div>


        {/* Displays copyright information at the bottom of the footer. */}
        <div className="hm-footer-bottom">
          © 2026 TagoreVeera's Fresh Mart. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}


// Exporting the Home component so it can be imported and used in App.jsx.
export default Home;
