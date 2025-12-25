import { beforeEach, describe, expect, it } from 'vitest'
import { RegisterUseCase } from './register'
import { compare } from 'bcrypt'
import { InMemoryRepository } from '@/repositories/in-momery/in-memory-user-repository'
import { UserAlreadyExistsError } from './erros/users-already-exists-error'

let usersRepository: InMemoryRepository
let sut: RegisterUseCase

describe('Register Use Case', () => {

    beforeEach(() => {
        usersRepository = new InMemoryRepository()
        sut = new RegisterUseCase(usersRepository)
    })

    it('should hash user password upon registration', async () => {

        const { user } = await sut.execute({
            name: 'Joh Doe',
            email: 'Johdoe@gmail.com',
            password: '123456'
        })

        const isPasswordCorrectHashed = await compare(
            '123456',
            user.password_hash
        )

        expect(isPasswordCorrectHashed).toBe(true)
    })

    it('should not be able to register with same email twice', async () => {

        const email = 'Johdoe@gmail.com'

        await sut.execute({
            name: 'Joh Doe',
            email,
            password: '123456'
        })

        await expect(() => sut.execute({
            name: 'Joh Doe',
            email,
            password: '123456'
        })).rejects.toBeInstanceOf(UserAlreadyExistsError)
    })

    it('should be able to register', async () => {

        const { user } = await sut.execute({
            name: 'Joh Doe',
            email: 'Johdoe@gmail.com',
            password: '123456'
        })

        expect(user.id).toEqual(expect.any(String))
    })
})