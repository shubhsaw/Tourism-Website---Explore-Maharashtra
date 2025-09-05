import React, { useState } from 'react'
import './Login.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  const[jsonData,setJsonData]=useState(null)
const navigate=useNavigate();

async  function handleLogin(e){
              e.preventDefault();
              // console.log(email, password);
              const res=await axios.get("http://localhost:5000/Admin")
                setJsonData(res.data)

                // ---------For check email and password
                let flag=false
              res.data.map((jsonData)=>{
                if(email===jsonData.email && password===jsonData.pass){
                  flag=true
                }

                
              })
              //-----Action on basis of valid/invalid creadetials
              if(flag){
                // alert("valid id")
                navigate("/AdminPanel")

              }else{
                alert("invalid")
              }
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <input 
          type="email" 
          value={email} 
          placeholder="Enter email"
          onChange={(e)=> setEmail(e.target.value)}
        />
        <input 
          type="password" 
          value={password} 
          placeholder="Enter password"
          onChange={(e)=> setPassword(e.target.value)}
        />
        <input type="submit" value="Login" />
      </form>
    </div>
  )
}

export default Login
