import { UsersRepository } from "@/repositories/users-repository"
import { User } from "@prisma/client";
import { ResourceNotFoundError } from "./erros/resource-not-found-error";

interface GetUserProfileUseCaseRequest {
    userId: string
}

interface GetProfileUseCaseResponse {
    user: User
}

export class GetProfileUseCase {

    constructor(
        private usersRepository: UsersRepository
    ){}

    async execute({ userId }: GetUserProfileUseCaseRequest): Promise<GetProfileUseCaseResponse>{
        const user = await this.usersRepository.findById(userId)

        if(!user) {
            throw new ResourceNotFoundError()
        }

        return {
            user
        }
    }

}