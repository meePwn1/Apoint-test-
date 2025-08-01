import type { ComponentProps } from 'react'
import styles from './button.module.css'
import clsx from 'clsx'

type Props = {} & ComponentProps<'button'>

export const Button = ({ className, ...props }: Props) => {
	return <button className={clsx(styles.button, className)} {...props} />
}
