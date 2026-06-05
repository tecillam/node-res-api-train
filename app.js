const express = require('express') // Seguimos con commonJS
const crypto = require('crypto') // para generar IDs unicos, nativo de node.js
const movies = require('./movies.json')
const { validateMovie, validatePartialMovie } = require('./schemas/movies')
const cors = require('cors')

const app = express()
app.use(express.json()) // Middleware para parsear JSON en el body de las peticiones
app.use(
  cors({
    origin: (origin, callback) => {
      const ACCEPTED_ORIGINS = [
        'http://localhost:8080',
        'http://localhost:1234',
        'https://movies.com'
      ]
      if (!origin || ACCEPTED_ORIGINS.includes(origin)) {
        return callback(null, true)
      }

      return callback(new Error('Not allawe by CORS'))
    }
  })
)
app.disable('x-powered-by')

app.get('/movies', (req, res) => {
  // Ejemplo de CORS que permite peticiones desde cualquier origen
  // res.header('Access-Control-Allow-Origin', '*')

  const { genre } = req.query
  if (genre) {
    const filteredMovies = movies.filter((m) =>
      m.genre.some((g) => g.toLowerCase() === genre.toLowerCase())
    )
    return res.json(filteredMovies)
  }
  res.json(movies)
})

app.get('/movies/:id', (req, res) => {
  // path-to-regexp
  const { id } = req.params
  const movie = movies.find((m) => m.id === id)
  if (movie) return res.json(movie)
  res.status(404).json({ error: 'Movie not found' })
})

app.post('/movies', (req, res) => {
  const result = validateMovie(req.body)
  if (result.error) {
    return res.status(400).json({ error: JSON.parse(result.error.message) })
  }

  const newMovie = {
    id: crypto.randomUUID(),
    ...result.data
  }
  // esto no sería rest porque estamos guardando en memoria, es solo para el ejemplo
  movies.push(newMovie)
  res.status(201).json(newMovie)
})

app.patch('/movies/:id', (req, res) => {
  const result = validatePartialMovie(req.body)

  if (!result.success) {
    return res.status(400).json({ error: JSON.parse(result.error.message) })
  }

  const { id } = req.params
  const movieIndex = movies.findIndex((m) => m.id === id)
  if (movieIndex < 0) {
    return res.status(404).json({ message: 'Movie not found' })
  }

  // Creamos un nuevo objeto con los datos actualizados de la película, pero aún no lo guardamos en el array
  const updateMovie = {
    ...movies[movieIndex],
    ...result.data
  }

  // Ahora sí, actualizamos la película en el array con el nuevo objeto
  movies[movieIndex] = updateMovie
  res.status(200).json(updateMovie)
})

app.delete('/movies/:id', (req, res) => {
  const { id } = req.params
  const movieIndex = movies.findIndex((m) => m.id === id)
  if (movieIndex < 0) {
    res.status(400).json({ message: 'Movie not found' })
  }

  movies.splice(movieIndex, 1)
  return res.status(204).json({ message: 'Movie deleted' })
})

const PORT = process.env.PORT ?? 1234

app.listen(PORT, () => {
  console.log(`Server listening on port http://localhost:${PORT}`)
})
