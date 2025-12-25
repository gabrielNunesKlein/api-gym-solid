import { UsersRepository } from "@/repositories/users-repository"
import { hash } from "bcrypt"
import { UserAlreadyExistsError } from "./erros/users-already-exists-error"
import { User } from "@prisma/client"

interface RegisterUserCaseRequest {
    name: string
    email: string
    password: string
}

interface RegisterUseCaseResponse {
    user: User
}

export class RegisterUseCase {

    constructor(
        private usersRepository: UsersRepository
    ){}

    async execute({ name, email, password }: RegisterUserCaseRequest): Promise<RegisterUseCaseResponse> {

        const password_hash = await hash(password, 6)
    
        const userWithEmail = await this.usersRepository.findByEmail(email)
    
        if(userWithEmail) {
            throw new UserAlreadyExistsError()
        }

        const user = await this.usersRepository.create({
            name,
            email,
            password_hash
        })

        return {
            user
        }
    }
}

