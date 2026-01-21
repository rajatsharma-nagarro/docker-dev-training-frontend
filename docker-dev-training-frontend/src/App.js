import React from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import UserDetails from "./components/UserDetails";

function App() {
  return (
    <div>
      <h1>User Management UI</h1>
      <Register />
      <Login />
      <UserDetails />
    </div>
  );
}

export default App;
