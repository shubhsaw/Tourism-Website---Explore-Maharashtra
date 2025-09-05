import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Read.css"; // Scoped only to this component

const Read = () => {
    const navigate=useNavigate();
  const { id } = useParams();

  const [db, setDb] = useState({
    name: "",
    desc: "",
    url: "",
    loc: "",
    rating: "",
    category: "",
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/DB/${id}`).then((res) => {
      setDb(res.data);
    });
  }, [id]);

  

  return (
    <div id="read-container">
      <label>Name</label>
      <h2>{db.name}</h2>

      <label>Description</label>
      <pre>{db.desc}</pre>

      <label>Image</label>
      <div className="image-preview">
        {db.url ? (
          <img src={db.url} alt={db.name} />
        ) : (
          <pre>No image available</pre>
        )}
      </div>

      <label>Location</label>
      <h3>{db.loc}</h3>

      <label>Rating</label>
      <h3 className="rating">{db.rating}</h3>

      <label>Category</label>
      <h3>{db.category}</h3>

      <button onClick={()=>{navigate(`/Edit/${id}`)}}>Edit</button>
      <button onClick={()=>{navigate(`/AdminPanel`)}}>Back</button>
    </div>
  );
};

export default Read;
