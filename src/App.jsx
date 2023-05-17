import React, { useEffect, useState } from 'react'
import { Layout, message } from 'antd'
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import useFetching from './hooks/useFetchingMovies'
import MoviesList from './components/moviesList/MoviesList'
import SearchInput from './components/searchInput/SearchInput'
import MovieItem from './components/movieItem/MovieItem'
import './App.css'
// хост с рандомным кодом лег, код приходит в local storage

function App() {
  const { dataMovies } = useFetching()
  const [movies, setMovies] = useState([])
  const { Header, Content } = Layout
  const [search, setSearch] = useState('')
  const [messageApi, contextHolder] = message.useMessage()
  const navigate = useNavigate()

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
      movie.name.toLowerCase().includes(search.toLowerCase().replace(' ', ''))
    )
    setMovies(filteredMovies)
  }

  const handlePressKeyFilterMovies = (event) => {
    if (event.key === 'Enter') handleClickFilterMovies()
    if (movies.length === 1 && event.key === 'Enter') {
      navigate(`/${movies[0].id}`)
      setSearch('')
    }
  }

  const updateMovies = () => {
    if (movies.length === 1) {
      movies.length = 0
    }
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
              <MovieItem error={errorComparison} success={successComparison} />
            }
          />
          <Route path="*" element={<MoviesList movies={movies} />} />
        </Routes>
      </Content>
    </div>
  )
}

export default App
