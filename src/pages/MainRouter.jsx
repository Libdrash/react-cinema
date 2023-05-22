import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { PropTypes } from 'prop-types'
import MoviesPage from './movies/MoviesPage'
import MoviePage from './movie/MoviePage'

function MainRouter(props) {
  const { movies, successAlert, errorAlert } = props
  return (
    <Routes>
      <Route path="/movies" element={<MoviesPage movies={movies} />} />
      <Route
        path="/movie/:id"
        element={<MoviePage error={errorAlert} success={successAlert} />}
      />
      <Route path="/" element={<MoviesPage movies={movies} />} />
      <Route path="/*" element={<div>Not found movies</div>} />
    </Routes>
  )
}

MainRouter.propTypes = {
  movies: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      img: PropTypes.string,
      name: PropTypes.string,
      seats: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.number)),
      description: PropTypes.string,
    })
  ).isRequired,
  successAlert: PropTypes.func.isRequired,
  errorAlert: PropTypes.func.isRequired,
}

export default MainRouter
