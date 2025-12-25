import { afterAll, beforeAll, describe, expect, it, test } from "vitest";
import request from 'supertest'
import { app } from '@/app'
import { createAndAuthenticateUser } from "@/utils/test/create-and-authenticate-user";


describe('create gym (e2e)', () => {
    
    beforeAll(async() => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('should to able create a gym', async () => {

        const { token } = await createAndAuthenticateUser(app, true)

        const profileResponse = await request(app.server)
            .post('/gyms')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'JavaScript Gym',
                description: '',
                phone: '',
                latitude: -27.2092052,
                longitude: -49.6401091
            })

        expect(profileResponse.statusCode).toEqual(201)

    })
})