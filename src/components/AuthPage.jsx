import { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";
import "./Auth.css";

/*
  Component Name: AuthPage
  Description:
   This component acts as a parent container for Login and Signup pages
  It controls which form (Login or Signup) should be displayed
  Uses state to toggle between Login and Signup components
*/

function AuthPage() {

    // State to decide whether Login or Signup page should be shown
    const [showLogin, setShowLogin] = useState(true);

    // UI part of AuthPage component
    return (
        <div className="container">

            {/* 
        If showLogin is true, show Login component
        Otherwise  show Signup component
      */}
            {showLogin ? (
                <Login
                    // Function to switch from Login to Signup
                    switchToSignup={() => setShowLogin(false)}
                />
            ) : (
                <Signup
                    // Function to switch from Signup to Login
                    switchToLogin={() => setShowLogin(true)}
                />
            )}
        </div>
    );
}

/*
  Exporting AuthPage component so, This allows AuthPage to be used in App.js or other files
*/
export default AuthPage;
