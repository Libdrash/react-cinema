import React from 'react'
import styles from './MovieSeats.module.css'

function MovieSeats() {
  return (
    <div className={styles.seats}>
      <h3 className={styles.head}>Seats</h3>
      <div className={styles.exampleSeats}>
        <div className="selected">Selected</div>
        <div className="free">Free</div>
        <div className="occupied">Occupied</div>
      </div>
    </div>
  )
}
export default MovieSeats
