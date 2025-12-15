import { useState } from "react";

/*
  Component Name: Signup
  Description:
   This component is used for new user registration
   It collects user details like name, phone, email and password
   It performs proper validation before signup
*/

function SignupForm({ switchToLogin }) {

  // State to store all signup form values like in login component do
  const [formData, setFormData] = useState({
    name: "",
    PhoneNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // State to store validation error messages
  const [errors, setErrors] = useState({});


  // Name should contain only alphabets and minimum 3 characters
  const nameRegex = /^[A-Za-z ]{3,}$/;

  // Phone number must be exactly 10 digits
  const phoneRegex = /^[0-9]{10}$/;

  // Standard email validation pattern
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    Purpose: Updates form values while typing and Clears error message for the current field
  */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error message when user start typing
    setErrors({
      ...errors,
      [name]: "",
    });
  };

  /*
    Function: handleSubmit
    Purpose:
    - Prevents page refresh
    - Validates all input fields
    - Shows success message if all validations pass
  */
  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    // Name validation
    if (!formData.name) {
      newErrors.name = "Name is required";
    } else if (!nameRegex.test(formData.name)) {
      newErrors.name = "Name must contain only alphabets (minimum 3 characters)";
    }

    // Phone number validation
    if (!formData.PhoneNumber) {
      newErrors.PhoneNumber = "Phone number is required";
    } else if (!phoneRegex.test(formData.PhoneNumber)) {
      newErrors.PhoneNumber = "Enter a valid 10-digit phone number";
    }

    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (!passwordRegex.test(formData.password)) {
      newErrors.password =
        "Password must include uppercase, lowercase, number and special character";
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Update error state
    setErrors(newErrors);

    // If no errors, signup is successful
    if (Object.keys(newErrors).length === 0) {
      alert("Signup Successful");
      console.log(" Login Successful");
      console.log("Submitted Login Data:", {
        email: formData.email,
        password: formData.password,
      });
    }
  };

  // UI part of Signup component
  return (
    <div className="card">

      {/* Signup heading */}
      <h2 className="title">Signup</h2>

      {/* Signup form */}
      <form onSubmit={handleSubmit}>

        {/* Full Name input */}
        <div className="input-group">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        {/* Email input */}
        <div className="input-group">
          <input
            type="text"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        {/* Phone number input */}
        <div className="input-group">
          <input
            type="tel"
            name="PhoneNumber"
            placeholder="Phone Number"
            value={formData.PhoneNumber}
            onChange={handleChange}
          />
          {errors.PhoneNumber && <p className="error">{errors.PhoneNumber}</p>}
        </div>

        {/* Password input */}
        <div className="input-group">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <p className="error">{errors.password}</p>}
        </div>

        {/* Confirm password input */}
        <div className="input-group">
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && (
            <p className="error">{errors.confirmPassword}</p>
          )}
        </div>

        {/* Signup button */}
        <button type="submit" className="btn">
          Signup
        </button>
      </form>

      {/* Link to switch to Login page */}
      <p className="switch-text">
        Already have an account?
        <span onClick={switchToLogin}> Login</span>
      </p>
    </div>
  );
}

/*
  Export Signup component so, This allows it to be imported and used in other files
*/
export default SignupForm;
