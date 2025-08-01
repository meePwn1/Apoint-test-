export type JwtToken = {
	id: number
	user_id: number
	created_at: number
	updated_at: number | null
	last_used_at: number
	expires: number
	user_agent: string | null
	token: string
	data: unknown | null
	status: number
	type: string | null
	phone: string | null
	position_id: number | null
}
