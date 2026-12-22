// Importing StrictMode from React.
// StrictMode helps identify potential problems in the application during development.
import { StrictMode } from "react";

// Importing createRoot from React DOM.
// createRoot is used to display the React application inside the HTML page.
import { createRoot } from "react-dom/client";

// Importing the main CSS file to apply global styles to the website.
import "./index.css";

// Importing the main App component.
// App contains all the pages and navigation routes of our website.
import App from "./App.jsx";

// Importing Provider from React Redux.
// Provider makes the Redux store available to all React components.
import { Provider } from "react-redux";

// Importing the Redux store.
// The store contains the application data, including shopping cart details.
import store from "./store.js";


// Finding the HTML element with the id "root" and creating a React root inside it.
createRoot(document.getElementById("root")).render(

  // StrictMode helps detect possible coding problems during development.
  <StrictMode>

    {/* Provider connects the Redux store with the entire React application.
        This allows components to access and update Redux data. */}
    <Provider store={store}>

      {/* Loading the main App component inside the Redux Provider. */}
      <App />

    </Provider>

  </StrictMode>,

);
