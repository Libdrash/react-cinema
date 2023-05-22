import PropTypes from 'prop-types'
import React from 'react'
import MoviesList from '../../components/MoviesList/MoviesList'

function MoviesPage(props) {
  const { movies } = props

  if (movies?.length === 0) {
    return <h4>Not found movies</h4>
  }

  return <MoviesList movies={movies} />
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
