import React from 'react'
import { PropTypes } from 'prop-types'
import styles from '../../pages/movie/MoviePage.module.css'

function MovieDescription(props) {
  const { movie } = props

  return (
    <div>
      <div className={styles.itemContent}>
        <img
          className={styles.itemContent__movieImg}
          src={movie.img}
          alt={movie.name}
        />
        <p className={styles.itemContent__description}>{movie.description}</p>
      </div>
    </div>
  )
}
MovieDescription.propTypes = {
  movie: PropTypes.shape({
    id: PropTypes.number,
    img: PropTypes.string,
    name: PropTypes.string,
    seats: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.number)),
    description: PropTypes.string,
  }).isRequired,
}
export default MovieDescription
