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

      <div className="p-4 pt-0 flex justify-center">
        <button
          className=" bg-orange-500 text-white py-2 px-4 rounded hover:bg-orange-700 transition-colors cursor-pointer"
          onClick={() => addToWatchList(movie)}
        >
          Agregar a la Watchlist
        </button>
      </div>  

    </div>
  );
};

export default MovieCard;