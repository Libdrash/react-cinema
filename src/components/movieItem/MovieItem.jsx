import React from 'react'
import { Spin } from 'antd'
import { useParams, NavLink } from 'react-router-dom'
import { PropTypes } from 'prop-types'
import styles from './MovieItem.module.css'
import MovieSeats from '../movieSeats/MovieSeats'

function MovieItem(props) {
  const { movies } = props
  const { id } = useParams()
  const foundMovie = movies.find((movie) => movie.id === +id)

  if (!foundMovie) {
    return <Spin />
  }

  return (
    <div className={styles.container}>
      <div className={styles.headOfMovieCard}>
        <NavLink to="/">
          <button className={styles.button_return} type="button">
            &lArr;
          </button>
        </NavLink>
        <h2>{foundMovie.name}</h2>
      </div>
      <div className={styles.itemContent}>
        <img
          className={styles.itemContent__movieImg}
          src={foundMovie.img}
          alt={foundMovie.name}
        />
        <p className={styles.itemContent__description}>
          {foundMovie.description}
        </p>
      </div>
      <MovieSeats seats={foundMovie.seats} />
    </div>
  )
}

MovieItem.propTypes = {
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

export default MovieItem
