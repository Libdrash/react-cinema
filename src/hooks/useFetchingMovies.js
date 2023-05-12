import { useState, useEffect } from 'react'
import axios from 'axios'
import masterKey from '../master-key'

const useFetching = (id) => {
  const [dataMovies, setMovies] = useState([])
  const [movie, setMovie] = useState(null)
  const url = 'https://api.jsonbin.io/v3/b/644938638e4aa6225e916a53/latest'

  const fetchMovies = () => {
    axios
      .get(url, {
        headers: {
          'X-Master-Key': masterKey,
        },
      })
      .then((response) => {
        setMovies(response.data.record.record.movies)
      })
      .catch((error) => {
        throw ('Oh, No!', error)
      })
  }

  useEffect(() => {
    fetchMovies()
  }, [])

  useEffect(() => {
    const foundMovie = dataMovies.find((item) => item.id === Number(id))
    setMovie(foundMovie)
  }, [dataMovies, id])

  return { dataMovies, movie }
}

export default useFetching
