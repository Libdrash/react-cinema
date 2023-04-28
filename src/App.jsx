import React, { useEffect, useState } from 'react'
import { Layout, Input } from 'antd'
import axios from 'axios'
import masterKey from './master-key'
import MoviesList from './components/moviesList/MoviesList'
import './App.css'

function App() {
  const url = 'https://api.jsonbin.io/v3/b/644938638e4aa6225e916a53/latest'
  const [movies, setMovies] = useState([])
  const { Header, Content } = Layout
  const { Search } = Input

  useEffect(() => {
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
  }, [])

  return (
    <div className="App">
      <Header className="header">
        <h1>#FFF_Cinema</h1>
      </Header>
      <Search className="inputSearchMovie" placeholder="Search movie . . ." />
      <Content className="content">
        <MoviesList movies={movies} />
      </Content>
    </div>
  )
}

export default App
