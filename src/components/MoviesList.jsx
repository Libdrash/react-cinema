import React, { useEffect, useState } from 'react'
import axios from 'axios'

function MoviesList() {
  const url = 'https://api.jsonbin.io/v3/b/644938638e4aa6225e916a53/latest'
  const [movies, setMovies] = useState([])
  useEffect(() => {
    axios
      .get(url, {
        headers: {
          'X-Master-Key':
            '$2b$10$CKPfprYmnstJLCLKyPTTeOvih6i0qmyTM0VFTqVTczVLBjP3quOGi',
        },
      })
      .then((response) => {
        setMovies(response.data.record.record.movies)
      })
      .catch((error) => {
        throw ('Oh, No!', error)
      })
  }, [])

  return (
    <div>
      <ul>
        {' '}
        {movies.map((movie) => (
          <li key={movie.id}>
            {movie.name} {movie.price}
          </li>
        ))}
      </ul>
    </div>
  )
}
export default MoviesList
