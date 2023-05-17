import PropTypes from 'prop-types'
import React from 'react'
import { Spin } from 'antd'
import { NavLink } from 'react-router-dom'
import styles from './MoviesList.module.css'

function MoviesList(props) {
  const { movies } = props

  const renderMovies = () =>
    movies.map((movie) => (
      <div>
        <div className={styles.afisha__item} key={movie.id}>
          <NavLink to={`/${movie.id}`}>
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
    ))

  if (movies?.length === 0) {
    return <Spin />
  }

  return <div className={styles.afisha}>{renderMovies()}</div>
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
