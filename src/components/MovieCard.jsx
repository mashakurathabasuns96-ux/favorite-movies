import React from 'react'

export default function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <h3>{movie.title}</h3>
      <p className="genre">{movie.genre}</p>
      <p className="reason">{movie.reason}</p>
    </article>
  )
}
