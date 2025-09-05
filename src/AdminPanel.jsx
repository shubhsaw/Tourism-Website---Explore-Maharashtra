import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminPanel.css";
import { toast } from "react-toastify";

const AdminPanel = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data on mount
  useEffect(() => {
    axios
      .get("http://localhost:5000/DB")
      .then((res) => {
        setRows(res.data); // API returns array of places
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  function handleEdit(row) {
    console.log("Edit:", row);
    navigate(`/Edit/${row.id}`)
  }

  function handleDelete(row) {
    console.log("Delete:", row);
    // navigate(`/Delete/${row.id}`)
    if(confirm("Are you sure you want to delete this place?"))
        {
        axios.delete(`http://localhost:5000/DB/${row.id}`).then((res)=>{
            toast.success("Place Deleted");
            // Refresh the page
            setRows((prevRows) => prevRows.filter((r) => r.id !== row.id));
        })
        }
  }

  function handleRead(row) {
    console.log("Read:", row);
    navigate(`/Read/${row.id}`)
  }

  return (
    <div className="admin-panel">
      <div className="ap-header">
        <h1>Admin Panel</h1>
        <button className="ap-add" onClick={() => navigate("/AddPlace")}>
          Create +
        </button>
      </div>

      <div className="ap-table-wrap">
        {loading ? (
          <p className="ap-empty">Loading data...</p>
        ) : (
          <table className="ap-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Image / URL</th>
                <th>Location</th>
                <th>Rating</th>
                <th>Category</th>
                <th className="ap-actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length > 0 ? (
                rows.map((r) => (
                  <tr key={r.id}>
                    <td className="ap-name">{r.name}</td>
                    <td className="ap-desc" title={r.desc}>
                      {r.desc}
                    </td>
                    <td>
                      {/* If URL is an image show img, else show link */}
                      {r.url?.match(/\.(jpeg|jpg|gif|png|webp)$/i) ? (
                        <img className="ap-thumb" src={r.url} alt={r.name} />
                      ) : (
                        <a href={r.url} target="_blank" rel="noreferrer">
                          {r.url}
                        </a>
                      )}
                    </td>
                    <td>{r.loc}</td>
                    <td>{r.rating}</td>
                    <td>{r.category}</td>
                    <td className="ap-actions">
                      <button className="ap-btn ap-edit" onClick={() => handleEdit(r)}> Edit </button>
                      <button className="ap-btn ap-delete" onClick={() => handleDelete(r)}> Delete </button>
                      <button className="ap-btn ap-read"  onClick={() => handleRead(r)}> Read </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="ap-empty">
                    No places found. Click “Create +”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
