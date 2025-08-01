import type { JwtToken } from '@/shared/types/jwt-token'

export type SignInRequest = {
	username: string
	password: string
}

export type SignInResponse = {
	id: number
	username: string
	status: number
	token: JwtToken
}
