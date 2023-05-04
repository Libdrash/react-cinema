import React, { useEffect, useState } from 'react'
import { Layout } from 'antd'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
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
      const foundLink = document.querySelector('a')
      foundLink.click()
    }
  }
  const updateMovies = () => {
    movies.length = 0
    setSearch('')
  }

  return (
    <BrowserRouter>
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
          <Routes>
            <Route path="/" element={<MoviesList movies={movies} />} />
            <Route path="/:id" element={<MovieItem movies={movies} />} />
          </Routes>
        </Content>
      </div>
    </BrowserRouter>
  )
}

export default App
