import { makeGetUserMetricsUseCase } from "@/use-cases/factories/make-get-user-metrics-use-case"
import { FastifyReply, FastifyRequest } from "fastify"


export async function metrics (request: FastifyRequest, reply: FastifyReply) {

    const getMetrics = makeGetUserMetricsUseCase()
    const { checkInsCount } = await getMetrics.execute({ 
        userId: request.user.sub,
    })

    return reply.status(200).send({ checkInsCount })
}