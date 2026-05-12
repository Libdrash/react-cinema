import { useState, useEffect } from 'react'
import axios from 'axios'

const useFetching = (id) => {
  const [primaryMovies, setPrimaryMovies] = useState([])
  const [movie, setMovie] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const url = process.env.REACT_APP_URL

  useEffect(() => {
    const fetchMovies = async () => {
      setIsLoading(true)
      try {
        const response = await axios.get(url)
        const normalizedMovies = response.data.map((item) => ({
          ...item,
          id: Number(item.id),
        }))
        setPrimaryMovies(normalizedMovies)
      } catch (error) {
        setPrimaryMovies([])
      } finally {
        setIsLoading(false)
      }
    }
    fetchMovies()
  }, [url])

  useEffect(() => {
    if (id === undefined) return
    const movieId = Number(id)
    const isMovieIdValid = Number.isInteger(movieId) && movieId > 0
    if (!isMovieIdValid) {
      setMovie(null)
      return
    }
    const foundMovie = primaryMovies.find((item) => item.id === movieId)
    setMovie(foundMovie || null)
  }, [primaryMovies, id])

  return { primaryMovies, movie, isLoading }
}

export default useFetching
