import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryRepository } from "@/repositories/in-momery/in-memory-user-repository";
import { hash } from "bcrypt";
import { GetProfileUseCase } from "./get-user-prfile";
import { ResourceNotFoundError } from "./erros/resource-not-found-error";

let usersRepository: InMemoryRepository
let sut: GetProfileUseCase

describe('Get profile user', () => {

    beforeEach(() => {
        usersRepository = new InMemoryRepository()
        sut = new GetProfileUseCase(usersRepository)
    })

    it('should be able get user', async () => {

        const createUser = await usersRepository.create({
            name: 'Joh Doe',
            email: 'Johdoe@gmail.com',
            password_hash: await hash('123456', 6)
        })

        const { user } = await sut.execute({
            userId: createUser.id
        })

        expect(user.id).toEqual(expect.any(String))
        expect(user.name).toEqual('Joh Doe')
    })

    it('should not be able user not found.', async () => {

        await expect(() => 
            sut.execute({
                userId: 'non-existing-user'
            }
        )).rejects.toBeInstanceOf(ResourceNotFoundError)

    })
})