import React from 'react'
import PropTypes from 'prop-types'
import { NavLink } from 'react-router-dom'
import styles from '../../pages/movies/MoviesPage.module.css'

function MovieCard(props) {
  const { movies } = props
  return (
    <div className={styles.afisha}>
      {movies.map((movie) => (
        <div key={movie.id}>
          <div className={styles.afisha__item}>
            <NavLink to={`/movie/${movie.id}`}>
              <img
                className={styles.afisha__item__image}
                src={movie.img}
                alt={movie.name}
              />
            </NavLink>
            <h3>{movie.name}</h3>
            <p className={styles.afisha__item__price} type="button">
              {movie.price} руб.
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
MovieCard.propTypes = {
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
export default MovieCard
