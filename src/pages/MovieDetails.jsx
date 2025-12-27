import React from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import movies from "../data/Movies";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((m) => m.id === parseInt(id));

  const handleGoBack = () => {
    navigate(-1);
  };

  if (!movie) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-red-400">Movie not found!</h2>
        <button
          onClick={handleGoBack}
          className="mt-4 px-6 py-2 bg-yellow-500 text-gray-900 font-semibold rounded-lg hover:bg-yellow-600 transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const getEmbedUrl = (url) => {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11
      ? `https://www.youtube.com/embed/${match[2]}`
      : url;
  };

  return (
    <div className="max-w-6xl mx-auto">
      <button
        onClick={handleGoBack}
        className="mb-8 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg flex items-center gap-2 transition-colors"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        Back to Movies
      </button>

      <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="md:flex">
          <div className="md:w-1/3">
            <img
              src={movie.posterURL}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:w-2/3 p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-4xl font-bold text-yellow-300 mb-2">
                  {movie.title}
                </h1>
                <div className="flex items-center gap-4 text-gray-300 mb-4">
                  <span className="flex items-center gap-1">
                    <svg
                      className="w-5 h-5 text-yellow-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {movie.rating}/10
                  </span>
                  <span>•</span>
                  <span>{movie.year}</span>
                  <span>•</span>
                  <span>{movie.duration}</span>
                  <span>•</span>
                  <span>{movie.director}</span>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-3 text-gray-200">
                Description
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {movie.description}
              </p>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-bold mb-2 text-gray-200">Genres</h3>
              <div className="flex flex-wrap gap-2">
                {movie.genre.map((g, index) => (
                  <span
                    key={index}
                    className="bg-yellow-600 text-white px-3 py-1 rounded-full"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-400">Director</div>
                <div className="font-semibold">{movie.director}</div>
              </div>
              <div className="bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-400">Year</div>
                <div className="font-semibold">{movie.year}</div>
              </div>
              <div className="bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-400">Duration</div>
                <div className="font-semibold">{movie.duration}</div>
              </div>
              <div className="bg-gray-700 p-4 rounded-lg">
                <div className="text-sm text-gray-400">Rating</div>
                <div className="font-semibold text-yellow-400">
                  {movie.rating}/10
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 border-t border-gray-700">
          <h2 className="text-2xl font-bold mb-6 text-gray-200">
            Official Trailer
          </h2>
          <div className="relative pb-[56.25%] h-0 rounded-xl overflow-hidden">
            <iframe
              src={getEmbedUrl(movie.trailer)}
              title={`${movie.title} Trailer`}
              className="absolute top-0 left-0 w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}
