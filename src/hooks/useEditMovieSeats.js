// import { useState, useEffect } from 'react'
// import axios from 'axios'
// import masterKey from '../master-key'

// const useEditMovieSeats = () => {
//   const [dataMovies, setMovies] = useState([])
//   const newMovies = [
//     {
//       id: 1,
//       img: 'https://www.vl.ru/afisha/uploads/events/a2a/55862_big.jpeg?v=1492766809',
//       name: 'Зеленая миля',
//       description:
//         'Обвиненный в страшном преступлении, Джон Коффи оказывается в блоке смертников тюрьмы «Холодная гора». Вновь прибывший обладал поразительным ростом и был пугающе спокоен, что, впрочем, никак не влияло на отношение к нему начальника блока Пола Эджкомба, привыкшего исполнять приговор.',
//       seats: [
//         [1, 0, 0, 0, 0],
//         [0, 0, 1, 0, 0],
//         [0, 1, 0, 0, 0],
//       ],
//       price: 200,
//     },
//   ]
//   //   const [movie, setMovie] = useState(null)

//   const url =
//     'https://api.jsonbin.io/v3/b/644938638e4aa6225e916a53/record/record/movies'

//   const mutateSeatsMovie = () => {
//     axios
//       .patch(
//         url,
//         {
//           movies: newMovies,
//         },
//         {
//           headers: {
//             'X-Master-Key': masterKey,
//           },
//         }
//       )
//       .then((response) => {
//         setMovies(response.data.record.record.movies)
//       })
//       .catch((error) => {
//         throw ('Oh, No!', error)
//       })
//   }

//   useEffect(() => {
//     mutateSeatsMovie()
//   }, [])

//   useEffect(() => {
//     const foundMovie = dataMovies.find((item) => item.id === Number(id))
//     setMovie(foundMovie)
//   }, [dataMovies, id])
//   console.log(dataMovies)
//   return { dataMovies, movie }

//   return { dataMovies }
// }

// export default useEditMovieSeats
// const mutateSeatsMovie = (movie) => {
//   axios.patch(url, record.movies[id-1].seats: movie, {
//     headers: {
//       'X-Master-Key': masterKey,
//     },
//   })
// }
