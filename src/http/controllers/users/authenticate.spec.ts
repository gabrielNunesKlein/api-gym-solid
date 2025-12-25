import { afterAll, beforeAll, describe, expect, it, test } from "vitest";
import request from 'supertest'
import { app } from '@/app'


describe('Authenticate user (e2e)', () => {
    
    beforeAll(async() => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('should to able authenticate user', async () => {

        await request(app.server).post('/users').send({
            name: 'Joh Doe',
            email: 'johdoe@example.com',
            password: '123456'
        })

        const response = await request(app.server).post('/sessions').send({
            email: 'johdoe@example.com',
            password: '123456'
        })

        expect(response.statusCode).toEqual(200)
        expect(response.body).toEqual({
            token: expect.any(String)
        })

    })
})