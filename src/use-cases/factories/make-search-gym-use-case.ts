import { PrismaGymsRepository } from "@/repositories/prisma/prisma-gyms-repository"
import { SearchGymUseCase } from "../search-gym"

export function makeSearchGymUseCase(){
    const gymRespository = new PrismaGymsRepository()
    const useCase = new SearchGymUseCase(gymRespository)

    return useCase
}