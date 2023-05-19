import React, { useEffect, useState } from 'react'
import { PropTypes } from 'prop-types'
import styles from './MovieSeats.module.css'

function MovieSeats(props) {
  const { seats, bookSeats, onOpenModal } = props

  const [selectedSeats, setSelectedSeats] = useState([])

  useEffect(() => {
    bookSeats(selectedSeats)
  }, [selectedSeats, bookSeats])

  const isSelected = (seat) => selectedSeats.includes(seat)

  const handleSeatClick = (seat) => {
    const updatedSeats = isSelected(seat)
      ? selectedSeats.filter((str) => str !== seat)
      : [...selectedSeats, seat]
    setSelectedSeats(updatedSeats)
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
                  handleSeatClick(seat)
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
        onClick={onOpenModal}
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
  onOpenModal: PropTypes.func.isRequired,
  bookSeats: PropTypes.func.isRequired,
}
export default MovieSeats
