import React, { useState } from "react";
import API from "../services/api";
import "./AddMovie.css";

function AddMovie() {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleAddMovie = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/movies/add",
        { title },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess("Movie added successfully!");
      setTitle("");

      setTimeout(() => {
        window.location.href = "/movies";
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.detail || "Something went wrong");
    }
  };

  return (
    <div className='add-container'>
      <div className='add-box'>
        <h2 className='title'>Add Movie</h2>

        <form onSubmit={handleAddMovie} className='form'>
          <input
            type='text'
            placeholder='Enter movie title'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className='input'
          />

          <button type='submit' className='btn'>
            Add Movie
          </button>

          {error && <p className='error'>{error}</p>}
          {success && <p className='success'>{success}</p>}
        </form>
      </div>
    </div>
  );
}

export default AddMovie;
