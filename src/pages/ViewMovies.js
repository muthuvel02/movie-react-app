import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./ViewMovies.css";

function ViewMovies() {
  const [movies, setMovies] = useState([]);
  const role = localStorage.getItem("role");

  const fetchMovies = async () => {
    try {
      const response = await API.get("/movies/list", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setMovies(response.data);
    } catch (err) {
      console.error("Error fetching movies:", err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this movie?")) return;

    try {
      await API.delete(`/movies/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      fetchMovies();
    } catch (err) {
      alert(err.response?.data?.detail || "Failed to delete movie");
    }
  };

  return (
    <div className='movie-container'>
      <div className='header-row'>
        <h1 className='movie-title'>Movie Collection</h1>

        {role === "maintainer" && (
          <button
            className='add-btn'
            onClick={() => (window.location.href = "/add-movie")}
          >
            + Add Movie
          </button>
        )}
      </div>

      <div className='movie-grid'>
        {movies.map((movie) => (
          <div key={movie.id} className='movie-card'>
            <h3 className='movie-name'>{movie.title}</h3>
            <p className='movie-meta'>📅 Year: {movie.year}</p>
            <p className='movie-meta'>⭐ Rating: {movie.rating}</p>
            <p className='movie-meta'>🎭 Genre: {movie.genre}</p>

            {role === "maintainer" && (
              <button
                className='delete-btn'
                onClick={() => handleDelete(movie.id)}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewMovies;
