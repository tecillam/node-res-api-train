const z = require('zod') // schema validator para validar datos de entrada
const movieSchema = z.object({
  title: z.string({
    invalid_type_error: 'Title must be a string',
    required_error: 'Title is required'
  }),
  year: z.number().int().min(1900).max(2026),
  director: z.string({
    invalid_type_error: 'Director must be a string',
    required_error: 'Director is required'
  }),
  genre: z
    .array(z.enum(['Action', 'Comedy', 'Crime', 'Drama', 'Horror', 'Sci-Fi']))
    .nonempty(),
  duration: z.number().positive(),
  poster: z.string(),
  rate: z.number().min(0).max(10).default(0)
})

function validateMovie(shape) {
  return movieSchema.safeParse(shape)
}

function validatePartialMovie(shape) {
  return movieSchema.partial().safeParse(shape)
}

module.exports = {
  validateMovie,
  validatePartialMovie
}
