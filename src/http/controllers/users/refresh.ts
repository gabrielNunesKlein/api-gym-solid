import { FastifyRequest, FastifyReply } from 'fastify'
import { InvalidCredentialsError } from "@/use-cases/erros/invalid-credentials-error"

export async function refresh (request: FastifyRequest, reply: FastifyReply) {
    await request.jwtVerify({ onlyCookie: true })

    const { role } = request.user

    try {

        const token = await reply.jwtSign({ role }, {
            sign: {
                sub: request.user.sub
            }
        })

        const refreshToken = await reply.jwtSign({ role }, {
            sign: {
                sub: request.user.sub,
                expiresIn: '7d'
            }
        })

        return reply
            .setCookie('refreshToken', refreshToken, {
                path: '/',
                secure: true,
                sameSite: true,
                httpOnly: true
            })
            .status(200).send({ token })

    } catch (err){
        if(err instanceof InvalidCredentialsError){
            return reply.status(400).send({ mesage: err.message })
        }

        throw err
    }
}