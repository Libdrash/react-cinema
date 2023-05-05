import React, { useState } from 'react'
import { PropTypes } from 'prop-types'
import styles from './MovieSeats.module.css'

function MovieSeats(props) {
  const { seats, handleOpenModal } = props
  const [selectedSeat, setSelectedSeat] = useState(false)

  const handleClickSeatFreeToSelected = (event) => {
    if (event.target.classList.contains(`free`)) {
      event.target.classList.toggle(`${styles.selectedSeat}`)
    }
    const selectedSeats = document.querySelectorAll(
      `.${styles.selectedSeat}`
    ).length
    if (selectedSeats !== 0) {
      setSelectedSeat(true)
    }
  }

  const renderSeats = () =>
    seats.map((row) => (
      <div className={styles.seatsRow} key={Math.random()}>
        {row.map((seat) => (
          <button
            type="button"
            aria-label="Seat"
            onClick={handleClickSeatFreeToSelected}
            key={Math.random()}
            className={
              seat
                ? `seat ${styles.occupiedSeat}`
                : `seat ${styles.freeSeat} free`
            }
          />
        ))}
      </div>
    ))

  return (
    <div className={styles.seats}>
      <h3 className={styles.head}>Места</h3>
      <div className={styles.exampleSeats}>
        <div className={styles.selected}>Выбрано</div>
        <div className={styles.free}>Свободно</div>
        <div className={styles.occupied}>Занято</div>
      </div>
      <div className={styles.seatsList}>{renderSeats()}</div>
      <button
        onClick={handleOpenModal}
        className={
          selectedSeat ? `${styles.payButton}` : `${styles.payButton_disabled}`
        }
        type="button"
      >
        Купить
      </button>
    </div>
  )
}
MovieSeats.propTypes = {
  seats: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.number)).isRequired,
  handleOpenModal: PropTypes.func.isRequired,
}
export default MovieSeats
