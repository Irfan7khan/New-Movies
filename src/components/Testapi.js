import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from './Hero';
import './Test.css'; // CSS file alag rakhi
import Loader from './Loader';

const Testapi = ({ movieMyInput }) => {
  const [Rdata, setRdata] = useState([]);
  const [loading, setLoading] = useState(false);
  const api_key = "ceb65d92";

  useEffect(() => {
    if (movieMyInput.trim()) {
      const movieSearch = async () => {
        setLoading(true);
        try {
          let rec = await fetch(`https://www.omdbapi.com/?s=${movieMyInput}&apikey=${api_key}`);
          let pro = await rec.json();
          if (pro.Response === "True") {
            setRdata(pro.Search);
          } else {
            setRdata([]);
          }
        } catch (err) {
          console.log("Error fetching:", err);
        } finally {
          setLoading(false);
        }
      };

      movieSearch();
    } else {
      setRdata([]);
    }
  }, [movieMyInput, api_key]);

  if (!movieMyInput.trim()) {
    return <Hero />;
  }

  return (
    <div className="search-results-container">
      {loading ? (
        <div className="loader">
          {Array.from({ length: 9 }).map((_, index) => (
            <div key={index} className={`cell d-${index + 1}`}></div>
          ))}
        </div>
      ) : (
        <div className="movie-grid">
          {Rdata.length > 0 ? (
            Rdata.map((movies, index) => (
              <div className="movie-card" key={index}>
                <Link to={`/movies/${movies.imdbID}`}>
                  <img
                    src={movies.Poster !== "N/A" ? movies.Poster : "https://via.placeholder.com/300x400?text=No+Image"}
                    alt={movies.Title}
                  />
                </Link>
                <h3>{movies.Title}</h3>
              </div>
            ))
            ) : (
                <div>
                  <Loader />
                  </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Testapi;
