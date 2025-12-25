import { makeSearchGymUseCase } from "@/use-cases/factories/make-search-gym-use-case"
import { FastifyReply, FastifyRequest } from "fastify"
import { z } from "zod"


export async function search (request: FastifyRequest, reply: FastifyReply) {
    const querySchema = z.object({
        q: z.string(),
        page: z.coerce.number().min(1).default(1)
    })

    const { q, page } = querySchema.parse(request.query)
    
    const searchGym = makeSearchGymUseCase()
    const { gyms } = await searchGym.execute({ query: q, page })

    return reply.status(200).send({ gyms })
}