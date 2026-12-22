// Importing React to create the Register component.
import React from "react";

// Importing useForm from React Hook Form.
// It helps to manage form inputs and form submission.
import { useForm } from "react-hook-form";


// Creating the Register component.
function Register() {

  // Using useForm to manage the registration form.
  // register connects input fields with React Hook Form.
  // handleSubmit handles form submission.
  // reset clears all input fields after successful registration.
  const { register, handleSubmit, reset } = useForm();


  // Creating a function to handle user registration.
  // userdata contains all the details entered by the user.
  let registerLogics = (userdata) => {


    // Getting the already registered users from localStorage.
    // JSON.parse converts the stored JSON string into a JavaScript array.
    // If no users are available, an empty array is created.
    let users = JSON.parse(localStorage.getItem("users")) || [];


    // Adding the newly registered user's details to the existing users array.
    // push() adds the new user at the end of the array.
    users.push(userdata);


    // Saving the updated users array into localStorage.
    // JSON.stringify converts the JavaScript array into a JSON string.
    localStorage.setItem("users", JSON.stringify(users));


    // Displaying a success message after registration.
    alert("Registration successful!");


    // Clearing all the input fields after successful registration.
    reset();

  };


  // Returning the registration form layout.
  return (

    // Fragment is used to group elements without creating an extra HTML element.
    <>

      {/* Creating the registration form.
          handleSubmit handles form submission and sends the entered details
          to the registerLogics function. */}
      <form onSubmit={handleSubmit(registerLogics)}>


        {/* User name input field.
            type="text" accepts normal text.
            placeholder displays a hint inside the input box.
            register connects this input with React Hook Form.
            required: true makes the field mandatory. */}
        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", { required: true })}
        />


        {/* br is used to move the next input field to a new line. */}
        <br></br>


        {/* Password input field.
            type="password" hides the entered password.
            placeholder displays a hint inside the input box.
            register connects this input with React Hook Form.
            required: true makes the field mandatory. */}
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />


        {/* Moving the next input field to a new line. */}
        <br></br>


        {/* Email input field.
            type="email" accepts email addresses.
            placeholder displays a hint inside the input box.
            register connects this input with React Hook Form.
            required: true makes the field mandatory. */}
        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />


        {/* Moving the next input field to a new line. */}
        <br></br>


        {/* Phone number input field.
            type="number" accepts numeric values.
            placeholder displays a hint inside the input box.
            register connects this input with React Hook Form.
            required: true makes the field mandatory. */}
        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })}
        />


        {/* Moving the Register button to a new line. */}
        <br></br>


        {/* Submit button.
            Clicking this button submits the registration form
            and calls the registerLogics function. */}
        <button type="submit"> Register </button>


      </form>

    </>
  );
}


// Exporting the Register component so it can be imported and used in App.jsx.
export default Register;
