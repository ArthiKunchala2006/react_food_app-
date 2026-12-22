// Importing React so we can create a React component.
import React from "react";

// Importing the CSS file to apply styles to this About Us page.
import "./Aboutus.css";

// Creating the Aboutus component.
function Aboutus() {

  // This function takes the user to the given page when called.
  const goTo = (path) => {
    window.location.href = path;
  };

  // Storing the features of our Fresh Mart in an array.
  const features = [
    {
      icon: "🥬", // Icon representing fresh vegetables.
      title: "Fresh Vegetables", // Heading of this feature.
      description: "Farm-fresh vegetables selected for your everyday cooking." // Short explanation of the feature.
    },
    {
      icon: "🍗", // Icon representing non-vegetarian products.
      title: "Quality Non-Veg", // Heading of this feature.
      description: "Quality chicken, meat, fish and seafood products." // Short explanation of the feature.
    },
    {
      icon: "🚚", // Icon representing home delivery.
      title: "Home Delivery", // Heading of this feature.
      description: "Convenient shopping delivered right to your doorstep." // Short explanation of the feature.
    },
    {
      icon: "💚", // Icon representing customer care.
      title: "Customer First", // Heading of this feature.
      description: "Your satisfaction and trust are our priority." // Short explanation of the feature.
    }
  ];

  // Storing the product categories with their images and page links.
  const products = [
    {
      title: "Fresh Vegetables", // Product category name.
      description: "Discover fresh vegetables and leafy greens.", // Description of the category.
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&auto=format&fit=crop", // Image displayed for vegetables.
      path: "/veg" // Page to open when the user clicks Explore Now.
    },
    {
      title: "Fresh Non-Veg", // Product category name.
      description: "Explore quality chicken, meat, fish and seafood.", // Description of the category.
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=700&auto=format&fit=crop", // Image displayed for non-veg products.
      path: "/nonveg" // Page to open when the user clicks Explore Now.
    }
  ];

  // Returning the complete About Us page layout.
  return (
    // Main container that holds the entire About Us page.
    <div className="about-page">

      {/* NAVBAR: Displays the website logo, navigation links and Shop Now button. */}
      <nav className="about-navbar">

        {/* Website logo and brand name. Clicking it takes the user to the home page. */}
        <a href="/" className="about-logo">
          TagoreVeera's <span>Fresh Mart</span>

          {/* Small tagline displayed below the website name. */}
          <small>FRESHNESS YOU CAN TRUST</small>
        </a>

        {/* Navigation links used to move between different website pages. */}
        <div className="about-nav-links">
          <a href="/">Home</a>
          <a href="/veg">Vegetables</a>
          <a href="/nonveg">Non-Veg</a>
          <a href="/about">About Us</a>
        </div>

        {/* Button that takes the user to the vegetable shopping page. */}
        <button onClick={() => goTo("/veg")}>
          Shop Now
        </button>

      </nav>

      {/* HERO SECTION: The first main section visitors see when opening the About Us page. */}
      <section className="about-hero">

        {/* Adds a dark overlay on the background image to make the text easier to read. */}
        <div className="about-hero-overlay"></div>

        {/* Contains the main heading, description and shopping button. */}
        <div className="about-hero-content">

          {/* Small welcome message displayed above the main heading. */}
          <span>WELCOME TO TAGOREVEERA'S FRESH MART</span>

          {/* Main heading introducing the Fresh Mart brand. */}
          <h1>
            Fresh Food.
            <br /> {/* Moves Healthy Living to the next line. */}
            Healthy Living.
          </h1>

          {/* Short introduction about the store and its products. */}
          <p>
            Bringing freshness and quality closer to your home.
            Discover a better way to shop for your everyday essentials.
          </p>

          {/* Button that takes the user to the vegetable shopping page. */}
          <button onClick={() => goTo("/veg")}>
            Explore Our Store →
          </button>

        </div>

      </section>

      {/* ABOUT INTRODUCTION: Explains what our Fresh Mart is about. */}
      <section className="about-intro">

        {/* Displays an image of fresh vegetables in the grocery market. */}
        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&auto=format&fit=crop"
            alt="Fresh vegetables in a grocery market" // Alternative text for the image.
          />
        </div>

        {/* Contains the introduction text about the Fresh Mart. */}
        <div className="about-intro-content">

          {/* Small heading that introduces the company. */}
          <span>WHO WE ARE</span>

          {/* Main heading of the introduction section. */}
          <h2>Your Everyday Partner for Freshness</h2>

          {/* First paragraph introducing our store and products. */}
          <p>
            Welcome to TagoreVeera's Fresh Mart, your destination for fresh
            vegetables and quality non-vegetarian products.
          </p>

          {/* Explains our belief in providing good food for a better life. */}
          <p>
            We believe that good food makes a better life.
            That's why we aim to make everyday grocery shopping
            simple, convenient and enjoyable.
          </p>

          {/* Explains the different products available in our store. */}
          <p>
            From fresh vegetables to quality meat and seafood,
            TagoreVeera's Fresh Mart brings your everyday shopping needs together
            in one convenient place.
          </p>

          {/* Button that takes the user to the shopping page. */}
          <button onClick={() => goTo("/veg")}>
            Start Shopping →
          </button>

        </div>

      </section>

      {/* MISSION AND VISION: Explains the goals and future plans of our Fresh Mart. */}
      <section className="about-mission">

        {/* Card displaying the mission of our Fresh Mart. */}
        <div className="about-mission-card">

          {/* Target emoji representing our mission. */}
          <div className="about-mission-icon">🎯</div>

          {/* Mission heading. */}
          <h2>Our Mission</h2>

          {/* Describes what our Fresh Mart aims to achieve. */}
          <p>
            To make fresh and quality grocery shopping
            accessible, convenient and enjoyable for every family.
          </p>

        </div>

        {/* Card displaying the vision of our Fresh Mart. */}
        <div className="about-mission-card">

          {/* Plant emoji representing growth and our vision. */}
          <div className="about-mission-icon">🌱</div>

          {/* Vision heading. */}
          <h2>Our Vision</h2>

          {/* Describes what we want our Fresh Mart to become in the future. */}
          <p>
            To become a trusted everyday shopping destination
            where customers can find freshness and quality.
          </p>

        </div>

      </section>

      {/* WHY CHOOSE US: Displays the main reasons customers should choose our store. */}
      <section className="about-features">

        {/* Heading and introduction for the features section. */}
        <div className="about-heading">

          {/* Small heading showing the brand name. */}
          <span>WHY TAGOREVEERA'S FRESH MART</span>

          {/* Main heading of this section. */}
          <h2>Why Choose Us?</h2>

          {/* Short description explaining the benefits of our store. */}
          <p>
            Making your grocery shopping experience better every day.
          </p>

        </div>

        {/* Displays all the feature cards in a grid layout. */}
        <div className="about-feature-grid">

          {/* map() loops through the features array and creates a card for each feature. */}
          {features.map((item, index) => (

            // Creates one feature card. The key helps React identify each card.
            <div className="about-feature-card" key={index}>

              {/* Displays the emoji of the current feature. */}
              <div className="about-feature-icon">
                {item.icon}
              </div>

              {/* Displays the title of the current feature. */}
              <h3>{item.title}</h3>

              {/* Displays the description of the current feature. */}
              <p>{item.description}</p>

            </div>

          ))}

        </div>

      </section>

      {/* OUR PRODUCTS: Displays the main product categories available in our store. */}
      <section className="about-services">

        {/* Heading and introduction for the products section. */}
        <div className="about-heading">

          {/* Small heading describing what our store offers. */}
          <span>WHAT WE OFFER</span>

          {/* Main heading of the products section. */}
          <h2>Explore Our Products</h2>

          {/* Short description of the available product categories. */}
          <p>
            Everything you need for your everyday kitchen.
          </p>

        </div>

        {/* Displays the product cards in a grid layout. */}
        <div className="about-service-grid">

          {/* map() loops through the products array and creates a card for each product category. */}
          {products.map((item, index) => (

            // Creates one product card. The key helps React identify each card.
            <div className="about-service-card" key={index}>

              {/* Displays the image of the current product category. */}
              <div className="about-service-image">
                <img src={item.image} alt={item.title} />
              </div>

              {/* Contains the product title, description and button. */}
              <div className="about-service-content">

                {/* Displays the product category name. */}
                <h3>{item.title}</h3>

                {/* Displays a short description of the product category. */}
                <p>{item.description}</p>

                {/* Opens the corresponding product page when clicked. */}
                <button onClick={() => goTo(item.path)}>
                  Explore Now →
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* QUALITY SECTION: Highlights the quality and freshness we promise our customers. */}
      <section className="about-quality">

        {/* Contains the quality message and shopping button. */}
        <div className="about-quality-content">

          {/* Small heading introducing our promise to customers. */}
          <span>OUR PROMISE</span>

          {/* Main message about freshness and quality. */}
          <h2>
            Freshness You Can Trust.
            Quality You Deserve.
          </h2>

          {/* Explains our commitment to providing a good shopping experience. */}
          <p>
            We are committed to bringing you a convenient
            shopping experience with products selected
            for your everyday needs.
          </p>

          {/* Button that takes the user to the vegetable shopping page. */}
          <button onClick={() => goTo("/veg")}>
            Shop With TagoreVeera's Fresh Mart →
          </button>

        </div>

      </section>

      {/* CONTACT CTA: Thanks visitors and encourages them to explore our store. */}
      <section className="about-contact">

        {/* Thank-you message for our customers. */}
        <h2>Thank You for Choosing TagoreVeera's Fresh Mart!</h2>

        {/* Short message encouraging customers to start shopping. */}
        <p>
          Your everyday freshness starts here.
          Explore our store and make shopping simple.
        </p>

        {/* Button that takes the user back to the home page. */}
        <button onClick={() => goTo("/")}>
          Back to Home →
        </button>

      </section>

      {/* FOOTER: Displays the brand information, useful links and product details. */}
      <footer className="about-footer">

        {/* Main footer area containing three different information sections. */}
        <div className="about-footer-main">

          {/* First footer section displays the brand name and description. */}
          <div>
            <h2>TagoreVeera's <span>Fresh Mart</span></h2>

            {/* Short description of the products available in our store. */}
            <p>
              Fresh vegetables and quality non-veg products
              for your everyday needs.
            </p>
          </div>

          {/* Second footer section displays links to different website pages. */}
          <div>
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="/veg">Vegetables</a>
            <a href="/nonveg">Non-Veg</a>
            <a href="/about">About Us</a>
          </div>

          {/* Third footer section displays the main product categories. */}
          <div>
            <h3>Our Products</h3>
            <p>Fresh Vegetables</p>
            <p>Fresh Chicken</p>
            <p>Fish & Seafood</p>
          </div>

        </div>

        {/* Displays the copyright information at the bottom of the footer. */}
        <div className="about-footer-bottom">
          © 2026 TagoreVeera's Fresh Mart. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}

// Exporting the Aboutus component so it can be imported and used in other files.
export default Aboutus;
