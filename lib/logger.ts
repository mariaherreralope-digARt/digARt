import { Log } from '@prisma/client'
import { prisma } from './prisma'

type LogAction =
  | 'USER_REGISTERED'
  | 'USER_LOGIN'
  | 'USER_LOGOUT'
  | 'PROFILE_UPDATED'
  | 'ITEM_CREATED'
  | 'ITEM_UPDATED'
  | 'ITEM_DELETED'
  | 'ITEM_PUBLISHED'
  | 'ITEM_PURCHASED'
  | 'TRANSACTION_COMPLETED'
  | 'TRANSACTION_FAILED'

export async function createLog(
  action: LogAction,
  userId?: string,
  details?: string
): Promise<Log> {
  return prisma.log.create({
    data: {
      action,
      userId,
      details,
    },
  })
}

export async function getLogs(limit = 100) {
  return prisma.log.findMany({
    take: limit,
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          name: true,
        },
      },
    },
  })
}
