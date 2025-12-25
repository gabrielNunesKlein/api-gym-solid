import { Gym } from "@prisma/client"
import { GymsRepository } from "@/repositories/gyms-repository"

interface FetchNerbyGymsUseCaseRequest {
    userLatitude: number;
    userLongitude: number;
}

interface FetchNerbyGymsUseCaseResponse {
    gyms: Gym[]
}

export class FetchNerbyGymsUseCase {

    constructor(
        private gymsRepository: GymsRepository
    ){}

    async execute({ userLatitude, userLongitude }: FetchNerbyGymsUseCaseRequest): Promise<FetchNerbyGymsUseCaseResponse> {

        const gyms = await this.gymsRepository.findManyNerby({ latitude: userLatitude, longitude: userLongitude })

        return {
            gyms
        }
    }
}

