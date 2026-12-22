// Importing React to create the Login component.
import React from "react";

// Importing useForm from React Hook Form.
// It helps to manage form inputs and form submission easily.
import { useForm } from "react-hook-form";

// Importing useNavigate to move the user to another page after login.
import { useNavigate } from "react-router-dom";


// Creating the Login component.
function Login() {

  // Using useForm to manage the login form.
  // register connects input fields with React Hook Form.
  // handleSubmit handles form submission.
  // reset clears all input fields.
  let { register, handleSubmit, reset } = useForm();


  // Creating useNavigate to navigate between website pages.
  let navigate = useNavigate();


  // Creating a function to check the login details entered by the user.
  // loginData contains the email and password entered in the form.
  let loginLogics = (loginData) => {


    // Getting all registered users from localStorage.
    // JSON.parse converts the stored JSON string into a JavaScript array.
    // If no users are registered, an empty array is used.
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];


    // Checking whether the entered email and password match any registered user.
    // find() searches for the first user whose email and password both match.
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password,
    );


    // Checking whether the entered login details are correct.
    if (validUser) {


      // If the login is successful, store the logged-in user's details in localStorage.
      // JSON.stringify converts the user object into a JSON string.
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));


      // Taking the user to the Vegetables page after successful login.
      navigate("/veg");


      // Reloading the page to update the website with the logged-in user's details.
      window.location.reload();

    } else {

      // If the email or password is incorrect, display an alert message.
      alert("login Faillllll Please wake up check code");

    }
  };


  // Returning the login form layout.
  return (

    // Fragment is used to group elements without creating an extra HTML element.
    <>

      {/* Creating the login form.
          handleSubmit checks the form and calls loginLogics with the entered details. */}
      <form onSubmit={handleSubmit(loginLogics)}>


        {/* Email input field.
            type="email" accepts email input.
            placeholder displays a hint inside the input box.
            register connects this input with React Hook Form.
            required: true makes the email field mandatory. */}
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />


        {/* Password input field.
            type="password" hides the entered password.
            placeholder displays a hint inside the input box.
            register connects this input with React Hook Form.
            required: true makes the password field mandatory. */}
        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />


        {/* Submit button.
            Clicking this button submits the login form. */}
        <button type="submit">Login</button>

      </form>

    </>
  );
}


// Exporting the Login component so it can be imported and used in App.jsx.
export default Login;
