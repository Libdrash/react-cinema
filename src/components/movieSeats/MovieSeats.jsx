import React, { useState } from 'react'
import { PropTypes } from 'prop-types'
import styles from './MovieSeats.module.css'

function MovieSeats(props) {
  const { seats, toggleOccupiedSeats, handleOpenModal } = props

  const [selectedSeats, setSelectedSeats] = useState([])

  // console.log(selectedSeats)
  const isSelected = (seat) => selectedSeats.includes(seat)
  const toggleSeat = (seat) => {
    if (isSelected(seat)) {
      setSelectedSeats(selectedSeats.filter((str) => str !== seat))
    } else {
      setSelectedSeats([...selectedSeats, seat])
    }
  }
  const handleClickSeat = (seat, rowIndex, seatIndex) => {
    toggleOccupiedSeats(rowIndex, seatIndex)
    toggleSeat(seat)
  }

  const renderSeats = () => (
    <div className={styles.seats}>
      {seats.map((row, rowIndex) => (
        <div key={Math.random()} className={styles.seatRow}>
          {row.map((seatValue, seatIndex) => {
            const seat = `${rowIndex}-${seatIndex}`
            return (
              <button
                data-selected={isSelected(seat)}
                data-occupied={seatValue}
                data-free={seatValue}
                type="button"
                key={seat}
                disabled={seatValue}
                onClick={() => {
                  handleClickSeat(seat, rowIndex, seatIndex)
                  // toggleSeat(seat)
                  // toggleOccupiedSeats(rowIndex, seatIndex)
                }}
                className={styles.seat}
              >
                {seatValue}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )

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
        hidden={!selectedSeats.length}
        type="button"
        className={styles.payButton}
      >
        Купить
      </button>
    </div>
  )
}
MovieSeats.propTypes = {
  seats: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.number)).isRequired,
  handleOpenModal: PropTypes.func.isRequired,
  toggleOccupiedSeats: PropTypes.func.isRequired,
}
export default MovieSeats
