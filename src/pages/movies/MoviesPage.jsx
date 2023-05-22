import PropTypes from 'prop-types'
import React from 'react'
import MovieCard from '../../components/MovieCard/MovieCard'

function MoviesPage(props) {
  const { movies } = props

  if (movies?.length === 0) {
    return <h4>Not found movies</h4>
  }

  return <MovieCard movies={movies} />
}
MoviesPage.propTypes = {
  movies: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      img: PropTypes.string,
      name: PropTypes.string,
      seats: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.number)),
      description: PropTypes.string,
    })
  ).isRequired,
}

export default MoviesPage
