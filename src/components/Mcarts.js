import React, { useEffect, useState } from 'react'
import './Mcarts.css'
import { useParams } from 'react-router-dom'
import Loader from './Loader'

const Mcarts = () => {
    const { id } = useParams()
    const [movieData, setMovieData] = useState(null) // null se initialize karo
    const api_key = "ceb65d92"

    useEffect(() => {
        const fetchMovie = async () => {
            let response = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${api_key}`)
            let data = await response.json()
            if (data.Response === "True") {
                setMovieData(data)
            } else {
                setMovieData(null)
            }
        }
        fetchMovie()
    }, [id])

    return (
    <div className="mcarts-container">
        {
            movieData ? (
                <div className="mcarts-card">
                    <img src={movieData.Poster} alt={movieData.Title} />
                    <h1>{movieData.Title}</h1>
                    <p>{movieData.Plot}</p>
                    <p>Released: {movieData.Released}</p>
                    <p>Genre: {movieData.Genre}</p>
                    <p>IMDb Rating: {movieData.imdbRating}</p>
                </div>
                ) : (
                        <div>
                            <Loader />
                            </div>
            )
        }
    </div>
)

}

export default Mcarts
