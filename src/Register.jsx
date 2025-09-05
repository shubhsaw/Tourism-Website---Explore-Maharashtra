import axios from 'axios';
import React, { useState } from 'react';
import './Register.css';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [contact, setContact] = useState("");
  const navigate=useNavigate();

  async function handleRegister(e) {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/Admin", {
        name, email, pass, contact
      });
      console.log("User saved:", res.data);
    } catch (err) {
      console.log(err);
    }
    navigate("/Login")
  }

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleRegister}>
        <label>Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />

        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required/>

        <label>Password</label>
        <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} required/>

        <label>Contact</label>
        <input type="number" value={contact} onChange={(e) => setContact(e.target.value)} required/>

        <Link to={"/Login"}>Already have Account</Link>
        <input type="submit" value="Register" />
      </form>
    </div>
  );
};

export default Register;
