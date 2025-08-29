// import { useState } from "react";
import "./App.css";
import { Routes, Route,Router } from "react-router-dom";
import { NavLink } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";



function App() {
  return (
    <div>
       
      <nav>
        <NavLink to="/register">Register</NavLink> <br></br>
        <NavLink to="/login">Login</NavLink>
      </nav>
      <Routes>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/login" element={<Login />}></Route>
      </Routes>
     
    </div>
  );
}

export default App;