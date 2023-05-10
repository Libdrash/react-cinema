import React, { useState } from 'react'
import { Modal, Spin, Button } from 'antd'
import MaskedInput from 'react-maskedinput'
import { useParams, NavLink, useNavigate } from 'react-router-dom'
import { PropTypes } from 'prop-types'
import styles from './MovieItem.module.css'
import MovieSeats from '../movieSeats/MovieSeats'

function MovieItem(props) {
  const { movies, success, error } = props
  const { id } = useParams()
  const navigate = useNavigate()
  const [comparison, setComparison] = useState(false)
  const foundMovie = movies.find((movie) => movie.id === Number(id))
  const [modalVisibility, setModalVisibility] = useState(false)
  const [modalCodeButtonDisabled, setModalCodeButtonDisabled] = useState(true)

  const handleOpenModal = () => {
    setModalVisibility(true)
  }
  const handleCancelModal = () => {
    setModalVisibility(false)
  }
  const handleOkModal = () => {
    if (comparison) {
      movies.length = 0
      navigate('/')
      success()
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
      setComparison(true)
    } else {
      setComparison(false)
    }
  }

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
      <MovieSeats handleOpenModal={handleOpenModal} seats={foundMovie.seats} />

      <Modal
        className={styles.modal}
        onOk={handleOkModal}
        onCancel={handleCancelModal}
        open={modalVisibility}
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
        >
          Получить код
        </Button>
        <input onBlur={handleBlurModalInputCode} placeholder="Введите код" />
      </Modal>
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
  success: PropTypes.func.isRequired,
  error: PropTypes.func.isRequired,
}

export default MovieItem
