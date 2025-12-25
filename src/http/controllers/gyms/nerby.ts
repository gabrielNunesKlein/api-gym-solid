import { makeNerbyGymsUseCase } from "@/use-cases/factories/make-fetch-nerby-gyms-use-case"
import { makeSearchGymUseCase } from "@/use-cases/factories/make-search-gym-use-case"
import { FastifyReply, FastifyRequest } from "fastify"
import { z } from "zod"


export async function nerbyGym (request: FastifyRequest, reply: FastifyReply) {

    const nerbySchema = z.object({
        latitude: z.coerce.number().refine((value) => {
            return Math.abs(value) <= 90
        }),
        longitude: z.coerce.number().refine((value) => {
            return Math.abs(value) <= 180
        })
    })

    const { latitude, longitude } = nerbySchema.parse(request.query)
    
    const nerbyGyms = makeNerbyGymsUseCase()
    const { gyms } = await nerbyGyms.execute({ userLatitude: latitude, userLongitude: longitude })

    return reply.status(200).send({ gyms })
}