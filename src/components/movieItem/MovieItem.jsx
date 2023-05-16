import React, { useState } from 'react'
import axios from 'axios'
import { Modal, Spin, Button } from 'antd'
import MaskedInput from 'react-maskedinput'
import { useParams, NavLink, useNavigate } from 'react-router-dom'
import { PropTypes } from 'prop-types'
import useFetching from '../../hooks/useFetchingMovies'
import styles from './MovieItem.module.css'
import MovieSeats from '../movieSeats/MovieSeats'

function MovieItem(props) {
  const { success, error } = props
  const { id } = useParams()
  const { movie } = useFetching(id)
  const [isComparison, setIsComparison] = useState(false)
  const [modalVisibility, setModalVisibility] = useState(false)
  const [modalCodeButtonDisabled, setModalCodeButtonDisabled] = useState(true)
  const [selectedSeatsList, setSelectedSeatsList] = useState([])
  const navigate = useNavigate()

  const toggleOccupiedSeats = (selectedSeats) => {
    setSelectedSeatsList(selectedSeats)
  }

  const handleOpenModal = () => {
    setModalVisibility(true)
  }
  const handleCancelModal = () => {
    setModalVisibility(false)
  }
  const handleOkModal = () => {
    if (isComparison) {
      const updatedSeats = movie.seats.map((row, rowIndex) =>
        row.map((seat, seatIndex) => {
          const isFree = selectedSeatsList.includes(`${rowIndex}-${seatIndex}`)
          if (seat === 1) {
            return 1
          }
          return isFree ? 1 : 0
        })
      )
      navigate('/')
      success()
      axios.patch(`http://localhost:4000/movies/${id}`, {
        seats: updatedSeats,
      })
    } else {
      navigate(`/${id}`)
      error()
    }
  }

  const handleOnChangeModalInput = (e) => {
    if (!e.target.value.includes('_')) {
      setModalCodeButtonDisabled(false)
    } else {
      setModalCodeButtonDisabled(true)
    }
  }
  const handleClickModalButtonFetch = () => {
    localStorage.setItem(
      'key',
      Math.floor(Math.random() * (9999 - 1111) + 1111)
    )
  }

  const handleBlurModalInputCode = (e) => {
    const code = JSON.parse(localStorage.getItem('key'))
    if (Number(e.target.value) === code) {
      setIsComparison(true)
    } else {
      setIsComparison(false)
    }
  }

  if (!movie) {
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
        <h2>{movie.name}</h2>
      </div>
      <div className={styles.itemContent}>
        <img
          className={styles.itemContent__movieImg}
          src={movie.img}
          alt={movie.name}
        />
        <p className={styles.itemContent__description}>{movie.description}</p>
      </div>
      <MovieSeats
        toggleOccupiedSeats={toggleOccupiedSeats}
        handleOpenModal={handleOpenModal}
        seats={movie.seats}
      />

      <Modal
        className={styles.modal}
        onOk={handleOkModal}
        onCancel={handleCancelModal}
        open={modalVisibility}
        cancelText="Отмена"
        okText="Ок"
      >
        <MaskedInput
          mask="+7 (111) 111-11-11"
          name="phoneNumber"
          placeholder="Введите номер..."
          className={styles.phoneInput}
          onChange={handleOnChangeModalInput}
        />
        <Button
          onClick={handleClickModalButtonFetch}
          disabled={modalCodeButtonDisabled}
          className={styles.getCodeButton}
        >
          Получить код
        </Button>
        <input onBlur={handleBlurModalInputCode} placeholder="Введите код" />
      </Modal>
    </div>
  )
}

MovieItem.propTypes = {
  success: PropTypes.func.isRequired,
  error: PropTypes.func.isRequired,
}

export default MovieItem
