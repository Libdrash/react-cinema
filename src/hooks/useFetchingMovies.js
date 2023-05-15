import { useState, useEffect } from 'react'
import axios from 'axios'
// import masterKey from '../master-key'
// комментарии на случай очередной смены сервера

const useFetching = (id) => {
  const [dataMovies, setMovies] = useState([])
  const [movie, setMovie] = useState(null)
  // const url = 'http://192.168.10.212:4000/movies'
  const url = 'http://localhost:3000/movies'

  const fetchMovies = () => {
    axios
      .get(url)
      .then((response) => {
        setMovies(response.data)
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
