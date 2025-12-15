import { useState } from "react";

/*
  Component Name: Login
  Description:
   This component handles user login
   It validates email and password before submission
   Uses React hooks for state management
*/

function LoginForm({ switchToSignup }) {

  // State to store form input values such as email or password
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // State to store validation error messages
  const [errors, setErrors] = useState({});

  /*
    Password validation rules are =>
    1. Minimum 8 characters
    2. At least 1 uppercase letter
    3. At least 1 lowercase letter
    4. At least 1 number
    5. At least 1 special character
  */
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  /*
    Function: handleChange
    Purpose: Updates form data while typing and Clears error message for current field
  */
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error for the field being edited
    setErrors({
      ...errors,
      [name]: "",
    });
  };

  /*
    Function: handleSubmit
    Purpose:
    - Prevents page reload
    - Validates email and password
    - Shows success message if no errors
  */
  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    // Email validation 
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (!passwordRegex.test(formData.password)) {
      newErrors.password =
        "Password must include uppercase, lowercase, number and special character";
    }

    // Update error state
    setErrors(newErrors);

    // If no errors, login is successful
    if (Object.keys(newErrors).length === 0) {
      alert("Login Successful");
      console.log(" Login Successful");
      console.log("Submitted Login Data:", {
        email: formData.email,
        password: formData.password,
      });

    }
  };

  // UI part of the LoginForm component
  return (
    // Main container card for login form
    <div className="card">

      {/* Login heading */}
      <h2 className="title">Login</h2>

      {/* Form starts here */}
      <form onSubmit={handleSubmit}>

        {/* Email input section */}
        <div className="input-group">
          <input
            type="text"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
          />


          {/* Show email error message if exists */}
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        {/* Password input section */}
        <div className="input-group">
          <input
            type="password"               // Password type input
            name="password"               // Field name
            placeholder="Enter Password"  // Placeholder text
            value={formData.password}     // Password value from state
            onChange={handleChange}       // Update value on typing
          />

          {/* Show password error message if exists */}
          {errors.password && <p className="error">{errors.password}</p>}
        </div>

        {/* Login button */}
        <button type="submit" className="btn">
          Login
        </button>
      </form>

      {/* Link to switch from Login to Signup page */}
      <p className="switch-text">
        Don't have an account?
        <span onClick={switchToSignup}> Signup</span>
      </p>
    </div>
  );
}

export default LoginForm; // Export Login component so, it can be used in other files
