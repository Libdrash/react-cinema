import React, { useState } from 'react'
import axios from 'axios'
import { Spin } from 'antd'
import { useParams, useNavigate } from 'react-router-dom'
import { PropTypes } from 'prop-types'
import useFetching from '../../hooks/useFetchingMovies'
import MovieSeats from '../../components/MovieSeats/MovieSeats'
import ReturnButton from '../../components/ReturnButton/ReturnButton'
import MovieDescription from '../../components/MovieDescription/MovieDescription'
import MovieModal from '../../components/MovieModal/MovieModal'
import styles from './MoviePage.module.css'

function MoviePage(props) {
  const { success, error } = props

  const { id } = useParams()

  const { movie } = useFetching(id)
  const url = process.env.REACT_APP_URL
  const [isCodeCorrect, setIsCodeCorrect] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [modalCodeButtonDisabled, setModalCodeButtonDisabled] = useState(true)
  const [selectedSeatsList, setSelectedSeatsList] = useState([])

  const navigate = useNavigate()

  const bookSeats = (selectedSeats) => setSelectedSeatsList(selectedSeats)
  const handleOpenModal = () => setShowModal(true)
  const handleCloseModal = () => setShowModal(false)

  const submitUpdatedSeats = () => {
    if (isCodeCorrect) {
      const { seats } = movie
      const updatedSeats = seats.map((places, row) =>
        places.map((seat, seatIndex) => {
          const isSeatFree = selectedSeatsList.includes(`${row}-${seatIndex}`)
          return seat === 1 ? 1 : Number(isSeatFree)
        })
      )
      navigate('/')
      success()
      axios.patch(`${url}/${id}`, {
        seats: updatedSeats,
      })
    } else {
      navigate(`/movie/${id}`)
      error()
    }
  }

  const handleChangeModalInput = (e) => {
    const isIncludes = e.target.value.includes('_')
    const isModalCodeButtonDisabled = isIncludes ? 1 : 0
    setModalCodeButtonDisabled(Boolean(isModalCodeButtonDisabled))
  }

  const handleClickModalButtonFetch = () => {
    localStorage.setItem(
      'key',
      Math.floor(Math.random() * (9999 - 1111) + 1111)
    )
    const getCodeButton = document.querySelector('.getCodeButton')
    getCodeButton.disabled = true
    setTimeout(() => {
      getCodeButton.disabled = false
    }, '60000')
  }

  const handleBlurModalInputCode = (e) => {
    const code = JSON.parse(localStorage.getItem('key'))
    const isIdenticalCodes = Number(e.target.value) === code
    const isIdenticalCodeCorrect = isIdenticalCodes ? 1 : 0
    setIsCodeCorrect(Boolean(isIdenticalCodeCorrect))
  }
  if (movie === null) {
    return <div>Not found movie</div>
  }
  if (!movie) {
    return <Spin />
  }

  return (
    <div className={styles.container}>
      <div className={styles.headOfMovieCard}>
        <ReturnButton />
        <h2>{movie.name}</h2>
      </div>
      <MovieDescription movie={movie} />
      <MovieSeats
        bookSeats={bookSeats}
        onOpenModal={handleOpenModal}
        seats={movie.seats}
      />
      <MovieModal
        modalCodeButtonDisabled={modalCodeButtonDisabled}
        showModal={showModal}
        onClickModalButtonFetch={handleClickModalButtonFetch}
        onChangeModalInput={handleChangeModalInput}
        onBlurModalInputCode={handleBlurModalInputCode}
        submitUpdatedSeats={submitUpdatedSeats}
        onCloseModal={handleCloseModal}
      />
    </div>
  )
}

MoviePage.propTypes = {
  success: PropTypes.func.isRequired,
  error: PropTypes.func.isRequired,
}

export default MoviePage
