import React from 'react'
import { PropTypes } from 'prop-types'
import styles from './MovieSeats.module.css'

function MovieSeats(props) {
  const { seats, handleOpenModal } = props
  // const [selectedSeats, setSelectedSeats] = useState([])
  // let isSelected
  const handleClickSeatFreeToSelected = (event) => {
    if (event.target.classList.contains('free')) {
      event.target.classList.toggle(styles.selectedSeat)
    }
    // isSelected = event.target.classList.contains(styles.selectedSeat)
    // console.log(isSelected)
    // if (isSelected) {
    //   setSelectedSeats([...selectedSeats, event.target.id])
    // } else {
    //   setSelectedSeats(
    //     selectedSeats.filter((seat) => seat.id !== event.target.id)
    //   )
    // }
  }
  // console.log(selectedSeats)
  const renderSeats = () =>
    seats.map((row) => (
      <div className={styles.seatsRow} key={Math.random()}>
        {row.map((seat) => (
          <button
            id={Math.floor(Math.random() * (999 - 111) + 111)}
            type="button"
            aria-label="Seat"
            onClick={handleClickSeatFreeToSelected}
            key={Math.random()}
            className={
              seat ? `${styles.occupiedSeat}` : `free ${styles.freeSeat}`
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
        // className={selectedSeat ? `${styles.payButton}` : `hidden`}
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
