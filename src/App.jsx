import React, { useEffect, useState } from 'react'
import { Layout, message } from 'antd'
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import useFetching from './hooks/useFetchingMovies'
import MoviesList from './components/moviesList/MoviesList'
import SearchInput from './components/searchInput/SearchInput'
import MovieItem from './components/movieItem/MovieItem'
import './App.css'

function App() {
  const { dataMovies } = useFetching()
  const [movies, setMovies] = useState([])
  const { Header, Content } = Layout
  const [search, setSearch] = useState('')
  const navigate = useNavigate()
  const [messageApi, contextHolder] = message.useMessage()

  useEffect(() => {
    if (movies.length === 0 || search === '') setMovies(dataMovies)
  }, [dataMovies, movies.length, search])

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
    navigate('/')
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
