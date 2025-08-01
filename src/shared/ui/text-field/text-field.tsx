import type { ComponentProps } from 'react'
import styles from './text-field.module.css'
import clsx from 'clsx'

type Props = { label?: string; error?: string } & ComponentProps<'input'>

export const TextField = ({ label, error, className, ...props }: Props) => {
	return (
		<label className={styles.wrapper}>
			{label && <span className={styles.label}>{label}</span>}
			<input className={clsx(styles.input, error && styles.inputError, className)} {...props} />
			{!!error && <span className={styles.error}>{error}</span>}
		</label>
	)
}
