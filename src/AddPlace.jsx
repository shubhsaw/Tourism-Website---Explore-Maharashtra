import axios from 'axios';
import React, { useState } from 'react'
import "./AddPlace.css"
import { useNavigate } from 'react-router-dom';

const AddPlace = () => {
    const navigate=useNavigate();
    const[formData,setFormData]=useState({
        name:"",
        desc:"",
        url:"",
        loc:"",
        rating:"",
        category:""
    });
    function handleForm(e){
        e.preventDefault();
        console.log(formData);
        
        const res=axios.post("http://localhost:5000/DB",formData);
        navigate("/AdminPanel")
    }

    function handleInput(e){
        // console.log(e.target);
        const{name,value}=e.target;
        setFormData((prev)=>({
            ...prev,
            [name]:value
        }))
        
    }
  return (
    <div>
      <form onSubmit={handleForm}>
        <div id='formContainer'>
        <label htmlFor="">Name</label>
        <input type="text" value={formData.name} name='name' onChange={handleInput} required/>

        <label htmlFor="">Description</label>
        <textarea type="textarea" name='desc' value={formData.desc} onChange={handleInput}/>

        <label htmlFor="">Image URL</label>
        <input type="text" name='url' value={formData.url} onChange={handleInput} required/>

        <label htmlFor="">Location</label>
        <input type="text" name='loc' value={formData.loc} onChange={handleInput} required/>

        <label htmlFor="">Rating</label>
        <input type="text" name='rating' value={formData.rating} onChange={handleInput} required/>

        <label htmlFor="">Category</label>
        <input type="text" name='category' value={formData.category} onChange={handleInput} required/>

        <input type="submit" />
        </div>
      </form>
    </div>
  )
}

export default AddPlace
