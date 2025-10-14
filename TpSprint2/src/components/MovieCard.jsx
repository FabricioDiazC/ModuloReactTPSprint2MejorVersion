import React from "react";

const MovieCard = ({ movie, addToWatchList }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img
        src={`/assets/imgMovies/${movie.img}.jpg`}
        alt={movie.name}
        className="w-full h-48 object-cover"
      />
      <p className="p-4 text-lg font-semibold">{movie.name}</p>
      <button
        className="m-4 w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors"
        onClick={() => addToWatchList(movie)}
      >
        Agregar a la Watchlist
      </button>
    </div>
  );
};

export default MovieCard;