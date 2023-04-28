/* eslint-disable react/prop-types */
import React from 'react'
import styles from './MoviesList.module.css'

function MoviesList(props) {
  const { movies } = props

  return (
    <div className={styles.afisha}>
      {' '}
      {movies.map((movie) => (
        <div className={styles.afisha__item} key={movie.id}>
          <h3>{movie.name}</h3>
          <img
            className={styles.afisha__item__image}
            src={movie.img}
            alt={movie.name}
          />
          <button className={styles.afisha__item__button} type="button">
            {movie.price} руб.
          </button>
        </div>
      ))}
    </div>
  )
}
export default MoviesList
