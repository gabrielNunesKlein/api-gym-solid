import fastify from 'fastify'
import { userRoutes } from './http/controllers/users/routes'
import { gymsRoutes } from './http/controllers/gyms/routes'
import { ZodError } from 'zod'
import { env } from 'env'
import fastifyJwt from '@fastify/jwt'
import { checkInRoute } from './http/controllers/check-ins/route'
import fastifyCookie from '@fastify/cookie'

export const app = fastify()

app.register(fastifyJwt, {
    secret: env.JWT_SECRET,
    cookie: {
        cookieName: 'refreshToken',
        signed: false
    },
    sign: {
        expiresIn: '10m',
    },
})

app.register(fastifyCookie)

app.register(userRoutes)
app.register(gymsRoutes)
app.register(checkInRoute)

app.setErrorHandler((error, _, reply) => {
    if(error instanceof ZodError){
        return reply.status(400).send({ messgae: 'Validation error ', issues: error.format() })
    }

    if(env.NODE_ENV !== 'production') {
        console.error(error)
    } else {
        // 
    }

    return reply.status(500).send({ message: 'Internal server error.'})
})