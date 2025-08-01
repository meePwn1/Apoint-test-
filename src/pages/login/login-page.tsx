import { LoginForm } from '@/features/auth'
import styles from './login-page.module.css'

export const LoginPage = () => {
	return (
		<div className={styles.wrapper}>
			<div className={styles.box}>
				<h2 className={styles.title}>Sign in</h2>
				<LoginForm />
			</div>
		</div>
	)
}
