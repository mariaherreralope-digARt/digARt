'use server'

import { signIn, signOut } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { registerSchema, loginSchema } from '@/lib/validations'
import bcrypt from 'bcryptjs'
import { createLog } from '@/lib/logger'
import { AuthError } from 'next-auth'
import { z } from 'zod'

export async function registerAction(formData: FormData) {
  try {
    const data = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
      name: formData.get('name') as string,
    }

    const validated = registerSchema.parse(data)

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: validated.email },
    })

    if (existingUser) {
      return { error: 'User with this email already exists' }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(validated.password, 10)

    // Create user
    const user = await prisma.user.create({
      data: {
        email: validated.email,
        password: hashedPassword,
        name: validated.name,
      },
    })

    // Log the registration
    await createLog('USER_REGISTERED', user.id)

    // Auto sign in after registration
    await signIn('credentials', {
      email: validated.email,
      password: validated.password,
      redirect: false,
    })

    return { success: true }
  } catch (error) {
    console.error('Registration error:', error)

    // Handle Zod validation errors
    if (error instanceof z.ZodError) {
      const firstError = error.errors[0]
      return { error: firstError.message }
    }

    return { error: 'Failed to register user' }
  }
}

export async function loginAction(formData: FormData) {
  try {
    const data = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    }

    const validated = loginSchema.parse(data)

    await signIn('credentials', {
      email: validated.email,
      password: validated.password,
      redirectTo: '/dashboard',
    })

    // Log the login
    const user = await prisma.user.findUnique({
      where: { email: validated.email },
    })
    if (user) {
      await createLog('USER_LOGIN', user.id)
    }

    return { success: true }
  } catch (error) {
    // Handle Zod validation errors
    if (error instanceof z.ZodError) {
      const firstError = error.errors[0]
      return { error: firstError.message }
    }

    if (error instanceof AuthError) {
      return { error: 'Invalid email or password' }
    }
    throw error
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: '/' })
}
