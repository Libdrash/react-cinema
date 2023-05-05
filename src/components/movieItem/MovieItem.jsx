import React, { useState } from 'react'
import { Modal, Spin } from 'antd'
// import CountryPhoneInput, { ConfigProvider } from 'antd-country-phone-input'
// import ru from 'world_countries_lists/data/countries/ru/world.json'
import MaskedInput from 'react-maskedinput'
import { useParams, NavLink, useNavigate } from 'react-router-dom'
import { PropTypes } from 'prop-types'
import styles from './MovieItem.module.css'
import MovieSeats from '../movieSeats/MovieSeats'

function MovieItem(props) {
  const { movies } = props
  const { id } = useParams()
  const navigate = useNavigate()
  const foundMovie = movies.find((movie) => movie.id === Number(id))
  const [modalVisibility, setModalVisibility] = useState(false)
  // const [valuePhoneInput, setValuePhoneInput] = useState('')
  const handleOpenModal = () => {
    setModalVisibility(true)
  }
  const handleCancelModal = () => {
    setModalVisibility(false)
  }
  const handleOkModal = () => {
    navigate('/')
  }
  // const handleOnChangeModalInput = (e) => {
  //   console.log(e)
  // }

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
        onOk={handleOkModal}
        onCancel={handleCancelModal}
        open={modalVisibility}
      >
        {/* <ConfigProvider locale={ru}>
          <CountryPhoneInput onChange={handleOnChangeModalInput} />
        </ConfigProvider> */}

        <MaskedInput
          mask="+7 (111) 111-11-11"
          name="phoneNumber"
          placeholder="Введите номер..."
          className={styles.phoneInput}
          // value={value}
          // onChange={handleOnChangeModalInput}
        />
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
}

export default MovieItem
