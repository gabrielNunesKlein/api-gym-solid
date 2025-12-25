import { FastifyReply, FastifyRequest } from "fastify";

export async function verifyJWT(request: FastifyRequest, reply: FastifyReply){
    try {
        const test = await request.jwtVerify()
    } catch(err){
        return reply.status(401).send({ message: 'Unauthorized.'})
    }
}