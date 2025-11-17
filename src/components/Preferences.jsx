import React from 'react'

export default function Preferences({ prefs }) {
  return (
    <section className="preferences card">
      <h2>Movie Preferences</h2>
      <ul>
        <li><strong>Favorite genres:</strong> {prefs.favoriteGenres.join(', ')}</li>
        <li><strong>Favorite actor/director:</strong> {prefs.favoritePeople}</li>
        <li><strong>How often I watch:</strong> {prefs.viewingFrequency}</li>
      </ul>
    </section>
  )
}
