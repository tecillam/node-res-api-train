import movies from '../movies.json' with { type: 'json' }
import { randomUUID } from 'crypto' // para generar IDs unicos, nativo de node.js

export class MovieModel {
  static async getAll({ genre }) {
    if (genre) {
      return movies.filter((movie) =>
        movie.genre.some((g) => g.toLowerCase() === genre.toLowerCase())
      )
    }
    return movies
  }

  static async getById({ id }) {
    const movie = movies.find((m) => m.id === id)
    return movie
  }

  static async create({ input }) {
    const newMovie = {
      id: randomUUID(),
      ...input
    }
    // esto no sería rest porque estamos guardando en memoria, es solo para el ejemplo
    movies.push(newMovie)
    return newMovie
  }

  static async delete({ id }) {
    const movieIndex = movies.findIndex((m) => m.id === id)
    if (movieIndex === -1) return false

    movies.splice(movieIndex, 1)
    return true
  }

  static async update({ id, input }) {
    const movieIndex = movies.findIndex((m) => m.id === id)
    if (movieIndex === -1) return false

    // Creamos un nuevo objeto con los datos actualizados de la película, pero aún no lo guardamos en el array
    const updateMovie = {
      ...movies[movieIndex],
      ...input
    }

    return movies[movieIndex]
  }
}
