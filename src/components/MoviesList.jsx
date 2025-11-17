import React from 'react'
import MovieCard from './MovieCard'

export default function MoviesList({ movies }) {
  return (
    <section className="movies card">
      <h2>My Top Picks</h2>
      <div className="movies-grid">
        {movies.map((m, i) => (
          <MovieCard key={i} movie={m} />
        ))}
      </div>
    </section>
  )
}
