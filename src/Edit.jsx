import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import "./Edit.css"
const Edit = () => {
    const navigate=useNavigate();
   const [db, setDb] = useState({
  name: "",
  desc: "",
  url: "",
  loc: "",
  rating: "",
  category: ""
});

    const{id}=useParams();

    useEffect(()=>{
       axios.get(`http://localhost:5000/DB/${id}`).then((res)=>{
            setDb(res.data);
            
        })
    },[])
   
    function handleEdit(e){
       
        const {name,value}=e.target;
        setDb((prev)=>({
            ...prev,
            [name]:value
        }))
    }

    function handleSave(e){
        e.preventDefault();
        console.log(db);
       axios.put( `http://localhost:5000/DB/${id}`,db).then((res)=>{
        console.log(res);
        navigate("/AdminPanel")
        
       }).catch((err)=>{
        console.log(err);
        
       })
        
    }
  return (
    <div>
        <form>
  <h2 className="form-title">✏️ Edit Place Details</h2>

  <label>Name</label>
  <input value={db.name} name='name' onChange={handleEdit} />

  <label>Description</label>
  <textarea name='desc' value={db.desc} onChange={handleEdit} />

  <label>Image URL</label>
  <input type="text" name='url' value={db.url} onChange={handleEdit} />

  <label>Location</label>
  <input type="text" name='loc' value={db.loc} onChange={handleEdit} />

  <label>Rating</label>
  <input type="text" name='rating' value={db.rating} onChange={handleEdit}  />

  <label>Category</label>
  <input type="text" name='category' value={db.category} onChange={handleEdit}  />

  <input type="submit" value="Save" onClick={handleSave}/>
</form>

    </div>
  )
}

export default Edit
