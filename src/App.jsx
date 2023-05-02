import React, { useEffect, useState } from 'react'
import { Layout } from 'antd'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import axios from 'axios'
import masterKey from './master-key'
import MoviesList from './components/moviesList/MoviesList'
import SearchInput from './components/searchInput/SearchInput'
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

  const handleSetSearchValue = (event) => setSearch(event.target.value)
  const handleClickFilterMovies = () => {
    const filteredMovies = movies.filter((movie) =>
      movie.name.toLowerCase().includes(search.toLowerCase())
    )
    setMovies(filteredMovies)
  }

  return (
    <BrowserRouter>
      <div className="App">
        <Header className="header">
          <h1>LOCinema</h1>
          <SearchInput
            handleClickFilterMovies={handleClickFilterMovies}
            search={search}
            handleSetSearchValue={handleSetSearchValue}
          />
        </Header>
        <Content className="content">
          <Routes>
            <Route />
          </Routes>
          <MoviesList movies={movies} />
        </Content>
      </div>
    </BrowserRouter>
  )
}

export default App
