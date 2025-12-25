import { PrismaGymsRepository } from '@/repositories/prisma/prisma-gyms-repository'
import { FetchNerbyGymsUseCase } from '../fetch-nerby-gyms'

export function makeNerbyGymsUseCase() {
  const gymsRepository = new PrismaGymsRepository()
  const useCase = new FetchNerbyGymsUseCase(gymsRepository)

  return useCase
}