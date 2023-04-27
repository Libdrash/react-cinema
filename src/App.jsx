import './App.css'

function App() {
  const movies = [
    {
      id: 1,
      name: 'Зеленая миля',
      seats: [
        [1, 0, 0, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 1, 0, 0, 0],
      ],
      price: 200,
    },
    {
      id: 2,
      name: 'Список Шиндлера',
      seats: [
        [0, 0, 0, 0, 0],
        [1, 0, 0, 0, 1],
        [0, 0, 0, 1, 1],
      ],
      price: 150,
    },
    {
      id: 3,
      name: 'Побег из Шоушенка',
      seats: [
        [1, 0, 1, 0, 0],
        [0, 1, 1, 0, 0],
        [0, 1, 0, 0, 0],
      ],
      price: 350,
    },
    {
      id: 4,
      name: 'Форрест Гамп',
      seats: [
        [0, 0, 0, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 0, 0, 0, 0],
      ],
      price: 250,
    },
    {
      id: 5,
      name: 'Властелин колец: Возвращение короля',
      seats: [
        [1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1],
      ],
      price: 300,
    },
  ]

  return (
    <div className="App">
      <h1 className="text-3xl font-bold underline">Hello world!</h1>
      <ul>
        {' '}
        {movies.map((movie) => (
          <li key={movie.id}>
            {movie.name} {movie.price}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
