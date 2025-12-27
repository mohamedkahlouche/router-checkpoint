import React from "react";
import MovieList from "./pages/MovieList";
import MovieDetails from "./pages/MovieDetails";
import { Route, Routes } from "react-router";

export default function Routers() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 py-4 px-6 shadow-lg">
        <h1 className="text-3xl font-bold text-center text-yellow-400">
          Movie Database
        </h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </main>
    </div>
  );
}
