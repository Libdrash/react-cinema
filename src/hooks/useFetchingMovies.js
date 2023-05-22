/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from 'react'
import axios from 'axios'

const useFetching = (id) => {
  const [primaryMovies, setPrimaryMovies] = useState([])
  const [movie, setMovie] = useState(null)
  const url = process.env.REACT_APP_URL
  const fetchMovies = async () => {
    const response = await axios.get(url)
    setPrimaryMovies(response.data)
  }

  useEffect(() => {
    fetchMovies()
  }, [])

  useEffect(() => {
    const foundMovie = primaryMovies.find((item) => item.id === Number(id))
    const regex = /[^1-6]/
    const check = regex.test(id)
    const result = check ? null : foundMovie
    setMovie(result)
  }, [primaryMovies, id])

  return { primaryMovies, movie }
}

export default useFetching
