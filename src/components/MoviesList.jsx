import React, { useEffect, useState } from 'react'
import { List, Input, Space } from 'antd'
import axios from 'axios'
import masterKey from '../master-key'

function MoviesList() {
  const url = 'https://api.jsonbin.io/v3/b/644938638e4aa6225e916a53/latest'
  const [movies, setMovies] = useState([])
  //   const onSearch = (e) => {
  //     console.log(e.target.value)
  //   }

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
    <div>
      {' '}
      <List bordered size="large">
        {movies.map((movie) => (
          <li key={movie.id}>
            {movie.name} {movie.price}
          </li>
        ))}
      </List>
      <Space direction="vertical">
        <Input
          //   onChange={onSearch}
          placeholder="input search text"
          style={{ width: 200 }}
        />
      </Space>
    </div>
  )
}
export default MoviesList
