import { beforeEach, describe, expect, it } from "vitest";
import { AuthenticateUseCase } from "./authenticate";
import { InMemoryRepository } from "@/repositories/in-momery/in-memory-user-repository";
import { hash } from "bcrypt";
import { InvalidCredentialsError } from "./erros/invalid-credentials-error";

let usersRepository: InMemoryRepository
let sut: AuthenticateUseCase

describe('Authenticate user', () => {

    beforeEach(() => {
        usersRepository = new InMemoryRepository()
        sut = new AuthenticateUseCase(usersRepository)
    })

    it('should be able to authenticate', async () => {
        await usersRepository.create({
            name: 'Joh Doe',
            email: 'Johdoe@gmail.com',
            password_hash: await hash('123456', 6)
        })

        const { user } = await sut.execute({
            email: 'Johdoe@gmail.com',
            password: '123456'
        })

        expect(user.id).toEqual(expect.any(String))
    })

    it('should not be able to authenticate with wrong email', async () => {
        const usersRepository = new InMemoryRepository()
        const sut = new AuthenticateUseCase(usersRepository)

        expect(() => 
            sut.execute({
                email: 'Johdoe@gmail.com',
                password: '123456'
            }
        )).rejects.toBeInstanceOf(InvalidCredentialsError)
    })

    it('should not be able to authenticate with wrong password', async () => {
        const usersRepository = new InMemoryRepository()
        const sut = new AuthenticateUseCase(usersRepository)

        await usersRepository.create({
            name: 'Joh Doe',
            email: 'Johdoe@gmail.com',
            password_hash: await hash('123456', 6)
        })

        expect(() => 
            sut.execute({
                email: 'Johdoe@gmail.com',
                password: '654321'
            }
        )).rejects.toBeInstanceOf(InvalidCredentialsError)
    })
})