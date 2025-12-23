import { NextRequest } from 'next/server'
import { verifyToken } from '@/lib/jwt'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function getUserFromRequest(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }
  const token = authHeader.substring(7)
  const payload = verifyToken(token)
  if (!payload || typeof payload === 'string') {
    return null
  }
  const user = await prisma.user.findUnique({
    where: { id: payload.id }
  })
  return user
}