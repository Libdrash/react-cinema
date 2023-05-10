import React, { useEffect, useState } from 'react'
import { Layout, message } from 'antd'
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import axios from 'axios'
import masterKey from './master-key'
import MoviesList from './components/moviesList/MoviesList'
import SearchInput from './components/searchInput/SearchInput'
import MovieItem from './components/movieItem/MovieItem'
import './App.css'

function App() {
  const url = 'https://api.jsonbin.io/v3/b/644938638e4aa6225e916a53/latest'
  const [movies, setMovies] = useState([])
  const { Header, Content } = Layout
  const [search, setSearch] = useState('')
  const navigate = useNavigate()
  const [messageApi, contextHolder] = message.useMessage()
  const successComparison = () =>
    messageApi.open({
      type: 'success',
      content: 'Успешно!',
    })
  const errorComparison = () =>
    messageApi.open({
      type: 'error',
      content: 'Ошибка',
    })

  useEffect(() => {
    if (movies.length === 0 || search === '')
      axios
        .get(url, {
          headers: {
            'X-Master-Key': masterKey,
          },
        })
        .then((response) => {
          setMovies(response.data.record.record.movies)
        })
        .catch((error) => {
          throw ('Oh, No!', error)
        })
  }, [search, movies.length])

  const handleSetSearchValue = (event) => {
    setSearch(event.target.value)
  }
  const handleClickFilterMovies = () => {
    const filteredMovies = movies.filter((movie) =>
      movie.name.toLowerCase().includes(search.toLowerCase())
    )
    setMovies(filteredMovies)
  }

  const handlePressKeyFilterMovies = () => {
    if (movies.length === 1) {
      navigate(`/${movies[0].id}`)
      movies.length = 0
      setSearch('')
    }
  }
  const updateMovies = () => {
    movies.length = 0
    setSearch('')
  }

  return (
    <div className="App">
      <Header className="header">
        <NavLink onClick={updateMovies} to="/">
          <h1>LOCinema</h1>
        </NavLink>
        <SearchInput
          handleClickFilterMovies={handleClickFilterMovies}
          search={search}
          handleSetSearchValue={handleSetSearchValue}
          handlePressKeyFilterMovies={handlePressKeyFilterMovies}
        />
      </Header>
      <Content className="content">
        {contextHolder}
        <Routes>
          <Route path="/" element={<MoviesList movies={movies} />} />
          <Route
            path="/:id"
            element={
              <MovieItem
                movies={movies}
                error={errorComparison}
                success={successComparison}
              />
            }
          />
          <Route path="*" element={<MoviesList movies={movies} />} />
        </Routes>
      </Content>
    </div>
  )
}

export default App
