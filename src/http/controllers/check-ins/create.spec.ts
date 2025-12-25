import { afterAll, beforeAll, describe, expect, it, test } from "vitest";
import request from 'supertest'
import { app } from '@/app'
import { createAndAuthenticateUser } from "@/utils/test/create-and-authenticate-user";
import { prisma } from "@/lib/prisma";


describe('create check-in (e2e)', () => {
    
    beforeAll(async() => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('should to able a create check-in', async () => {

        const { token } = await createAndAuthenticateUser(app)


        const gym = await prisma.gym.create({
            data: {
                title: 'JavaScript Gym',
                latitude: -27.2092052,
                longitude: -49.6401091,
            },
        })

        const profileResponse = await request(app.server)
            .post(`/gyms/${gym.id}/checkIns`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                latitude: -27.2092052,
                longitude: -49.6401091,
            })

        expect(profileResponse.statusCode).toEqual(201)

    })
})