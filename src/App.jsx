import React from 'react'
import { DatePicker, Button } from 'antd'
import MoviesList from './components/MoviesList'
import './App.css'

function App() {
  return (
    <div className="App">
      <MoviesList />
      <DatePicker />
      <Button />
    </div>
  )
}

export default App
