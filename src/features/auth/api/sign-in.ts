import type { SignInRequest, SignInResponse } from '@/features/auth/api/types'
import { api } from '@/shared/api/api-client'

export const signInUrl = '/hr/user/sign-in'
export const signIn = async (data: SignInRequest) =>
	api.post<SignInResponse>(signInUrl, data, { params: { include: 'token' } })
