import React from 'react'
import PropTypes from 'prop-types'
import styles from '../../pages/movies/MoviesPage.module.css'
import MovieCard from './MovieCard'

function MoviesList(props) {
  const { movies } = props
  return (
    <div className={styles.afisha}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}
MoviesList.propTypes = {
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
export default MoviesList
