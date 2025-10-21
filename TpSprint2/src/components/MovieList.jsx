import React from 'react'
import movies from '../api/movies.json'
import MovieCard from './MovieCard'
import backgroundImage from '/fondocalabazas.jpg'
const MovieList = ({watchlist, setWatchlist}) => {

    const addToWatchList = (movie) => {
        setWatchlist([...watchlist, movie]);
        localStorage.setItem("watchlist", JSON.stringify([...watchlist, movie]));
    }

  return (
    <>
    <div 
        className="bg-center"
        style={{backgroundImage: `url(${backgroundImage})`}}
        >
            <div className='p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {/* Aquí va la lista de peliculas, o sea mapearlas */}
                {
                    movies.map(movie => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                            addToWatchList={addToWatchList}
                        />
                    ))}
            </div>
        </div>
    </>
  )
}

export default MovieList