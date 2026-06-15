import express, { json } from 'express' // Seguimos con commonJS
import { moviesRouter } from './routes/movies.js'
import { corsMiddleware } from './middlewares/cors.js'

const app = express()
app.use(json()) // Middleware para parsear JSON en el body de las peticiones
app.use(corsMiddleware()) // Middleware para manejo de CORS
app.disable('x-powered-by')

// Todos los recursos que sean /movies los va a manejar el moviesRouter
app.use('/movies', moviesRouter)

const PORT = process.env.PORT ?? 1234

app.listen(PORT, () => {
  console.log(`Server listening on port http://localhost:${PORT}`)
})
