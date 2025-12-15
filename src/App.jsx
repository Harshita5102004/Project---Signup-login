import AuthPage from "./components/AuthPage.jsx";
/*
  Component Name: App
  Description:
  - This is the root component of the React application
  - It renders the AuthPage component
  - AuthPage handles Login and Signup functionality
*/

function App() {

    // Render the main authentication page
    return <AuthPage />;
}

/*
  Exporting App component so, This allows React to render it inside index.js / main.jsx
*/
export default App;
