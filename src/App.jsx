import React from 'react'
import Header from './components/Header'
import Intro from './components/Intro'
import MoviesList from './components/MoviesList'
import Preferences from './components/Preferences'

export default function App() {
  const movies = [
    {
      title: 'Lokha',
      genre: 'Drama / Romance',
      reason:
        'I love Lokha because it has an emotional storyline and powerful characters. The connection between the leads feels very real, and the music adds depth to every scene.'
    },
    {
      title: 'Sanam Teri Kasam',
      genre: 'Romantic Drama',
      reason:
        'This movie is one of my all-time favorites because of its heartbreaking love story. The chemistry and emotional ending make it unforgettable.'
    },
    {
      title: 'Shershah',
      genre: 'Biographical / War',
      reason:
        'Shershah inspires me every time I watch it. The portrayal of Captain Vikram Batra is powerful, and the patriotic scenes are deeply emotional.'
    },
    {
      title: 'Maharshi',
      genre: 'Drama / Action',
      reason:
        'Maharshi motivates me with its strong message about success, friendship, and helping society. Mahesh Babu’s performance is outstanding.'
    }
  ]

  const preferences = {
    favoriteGenres: ['Romance', 'Drama', 'Action'],
    favoritePeople: 'Mahesh Babu (actor) / Sidharth Malhotra (actor)',
    viewingFrequency: 'I watch movies 3–4 times a week'
  }

  return (
    <div className="app">
      <Header />
      <main className="container">
        <Intro />
        <MoviesList movies={movies} />
        <Preferences prefs={preferences} />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} — My Favorite Movies Showcase
      </footer>
    </div>
  )
}
