import { afterAll, beforeAll, describe, expect, it, test } from "vitest";
import request from 'supertest'
import { app } from '@/app'


describe('refresh token user (e2e)', () => {
    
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

        const authResponse = await request(app.server).post('/sessions').send({
            email: 'johdoe@example.com',
            password: '123456'
        })

        const cookies = authResponse.get('Set-Cookie')
        if (!cookies) {
            throw new Error('Cookies não definidos')
        }

        const response = await request(app.server)
            .patch('/token/refresh')
            .set('Cookie', cookies)
            .send();

        expect(response.statusCode).toEqual(200)
        expect(response.body).toEqual({
            token: expect.any(String)
        })

        expect(response.get('Set-Cookie')).toEqual([
            expect.stringContaining('refreshToken=')
        ])
    })
})