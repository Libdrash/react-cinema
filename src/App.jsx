import React, { useEffect, useState } from 'react'
import { Layout, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import useFetching from './hooks/useFetchingMovies'
import MainRouter from './pages/MainRouter'
import Header from './components/Header/Header'
import './App.css'

function App() {
  const { primaryMovies } = useFetching()

  const [movies, setMovies] = useState([])
  const [search, setSearch] = useState('')

  const navigate = useNavigate()

  const { Content } = Layout
  const [alert, contextHolder] = message.useMessage()

  useEffect(() => {
    if (search === '') setMovies(primaryMovies)
  }, [primaryMovies, search])

  const followCursor = () => {
    const el = document.querySelector('.follow-cursor')
    window.addEventListener('mousemove', (e) => {
      if (!e.target) return
      el.style.left = `${e.pageX}px`
      el.style.top = `${e.pageY}px`
    })
  }
  useEffect(() => {
    followCursor()
  }, [])

  const successAlert = () =>
    alert.open({
      type: 'success',
      content: 'Успешно!',
    })

  const errorAlert = () =>
    alert.open({
      type: 'error',
      content: 'Ошибка',
    })

  const handleSetSearchValue = (event) => setSearch(event.target.value)

  const handleClickFilterMovies = () => {
    const filteredMovies = movies.filter((movie) =>
      movie.name.toLowerCase().includes(search.toLowerCase().replace(' ', ''))
    )
    setMovies(filteredMovies)
  }

  const handlePressKeyFilterMovies = (event) => {
    if (event.key === 'Enter') handleClickFilterMovies()
    if (movies.length === 1 && event.key === 'Enter') {
      navigate(`/movie/${movies[0].id}`)
      setSearch('')
    }
  }

  const handleClickHeader = () => setSearch('')

  return (
    <div className="App">
      <Header
        onSetSearchValue={handleSetSearchValue}
        onPressKeyFilterMovies={handlePressKeyFilterMovies}
        onClickHeader={handleClickHeader}
        onClickFilterMovies={handleClickFilterMovies}
        search={search}
      />
      <Content className="content">
        {contextHolder}
        <MainRouter
          successAlert={successAlert}
          errorAlert={errorAlert}
          movies={movies}
        />
      </Content>
      <div className="follow-cursor" />
    </div>
  )
}

export default App
