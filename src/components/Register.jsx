import React from "react";
import './Register.css'
function Register() {
  return (
    <div>
      <div className="registercontainer">
        <h2>Register To Login </h2>
        <input type="text" placeholder="Enter your name"/>
        <input type="text" placeholder="Create your password" />
        <input type="text" placeholder="Confirm your password" />

        <button >Register</button>

      </div>
    </div>
  );
}

export default Register;
