import { TextField } from '@/shared/ui/text-field'
import { useState, type ChangeEvent } from 'react'
import styles from './login-form.module.css'
import { signIn } from '@/features/auth/api'
import { Button } from '@/shared/ui/button'
import { useNavigate } from 'react-router'
import { ROUTES } from '@/shared/constants/routes'
import z from 'zod'
import { useAuth } from '@/app/providers/auth-provider/use-auth'

const schema = z.object({
	username: z.string().trim().min(1, { error: 'Username required' }),
	password: z.string().trim().min(6, { error: 'Password must be at least 6 characters' }),
})

type FormValues = z.infer<typeof schema>
type FormErrors = Partial<Record<keyof FormValues | 'root', string>>

export const LoginForm = () => {
	const { setToken } = useAuth()
	const navigate = useNavigate()

	const [username, setUsername] = useState('')
	const [password, setPassword] = useState('')
	const [errors, setErrors] = useState<FormErrors>({})
	const [isLoading, setIsLoading] = useState(false)

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()

		const result = schema.safeParse({ username, password })

		if (!result.success) {
			const zodErrors = z.flattenError(result.error)
			setErrors({
				password: zodErrors.fieldErrors.password?.[0],
				username: zodErrors.fieldErrors.username?.[0],
			})
			return
		}

		setIsLoading(true)

		try {
			const res = await signIn({ username, password })
			setToken(res.data.token)
			navigate(ROUTES.MATERIALS)
		} catch (error) {
			console.error('Ошибка при логинизации', error)
			setErrors({ ...errors, root: 'Invalid username or password' })
		} finally {
			setIsLoading(false)
		}
	}

	const handleRootErrorChange = () => {
		if (errors.root) {
			setErrors({ ...errors, root: undefined })
		}
	}

	const handleUsername = (e: ChangeEvent<HTMLInputElement>) => {
		setUsername(e.target.value)

		handleRootErrorChange()

		const result = schema.shape.username.safeParse(e.target.value)
		if (result.success) {
			setErrors({ ...errors, username: undefined })
		}
	}

	const handlePassword = (e: ChangeEvent<HTMLInputElement>) => {
		setPassword(e.target.value)

		handleRootErrorChange()

		const result = schema.shape.password.safeParse(e.target.value)
		if (result.success) {
			setErrors({ ...errors, password: undefined })
		}
	}

	return (
		<form className={styles.form} onSubmit={handleSubmit}>
			{errors.root && <h3 className={styles.error}>{errors.root}</h3>}
			<TextField label='Login' name='username' value={username} onChange={handleUsername} error={errors.username} />

			<TextField
				label='Password'
				name='password'
				value={password}
				onChange={handlePassword}
				type='password'
				error={errors.password}
			/>

			<Button type='submit' disabled={isLoading}>
				Sign in
			</Button>
		</form>
	)
}
