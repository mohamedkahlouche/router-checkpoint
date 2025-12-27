import React from "react";
import movies from "../data/Movies";
import { Link } from "react-router";

export default function MovieList() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-yellow-300">
        Featured Movies
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <Link to={`/movie/${movie.id}`} key={movie.id}>
            <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 hover:scale-105 transform transition-transform cursor-pointer">
              <img
                src={movie.posterURL}
                alt={movie.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-semibold">{movie.title}</h3>
                  <span className="bg-yellow-500 text-gray-900 font-bold px-2 py-1 rounded">
                    {movie.rating}/10
                  </span>
                </div>
                <p className="text-gray-300 text-sm line-clamp-2">
                  {movie.description}
                </p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {movie.genre.map((g, index) => (
                    <span
                      key={index}
                      className="text-xs bg-gray-700 px-2 py-1 rounded"
                    >
                      {g}
                    </span>
                  ))}
                </div>
                <div className="mt-4">
                  <span className="inline-block bg-blue-600 text-white text-xs px-2 py-1 rounded">
                    Click for details →
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
