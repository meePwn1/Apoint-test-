import type { ComponentProps } from 'react'
import clsx from 'clsx'

import styles from './table.module.css'

const Table = ({ className, ...props }: ComponentProps<'table'>) => (
	<table className={clsx(styles.table, className)} {...props} />
)

const TableHeader = ({ className, ...props }: ComponentProps<'thead'>) => (
	<thead className={clsx(styles.thead, className)} {...props} />
)

const TableBody = ({ className, ...props }: ComponentProps<'tbody'>) => (
	<tbody className={clsx(styles.tbody, className)} {...props} />
)

const TableFooter = ({ className, ...props }: ComponentProps<'tfoot'>) => (
	<tfoot className={clsx(styles.tfoot, className)} {...props} />
)

const TableRow = ({ className, ...props }: ComponentProps<'tr'>) => (
	<tr className={clsx(styles.tr, className)} {...props} />
)

const TableHead = ({ className, ...props }: ComponentProps<'th'>) => (
	<th className={clsx(styles.th, className)} {...props} />
)

const TableCell = ({ className, ...props }: ComponentProps<'td'>) => (
	<td className={clsx(styles.td, className)} {...props} />
)

const TableCaption = ({ className, ...props }: ComponentProps<'caption'>) => (
	<caption className={clsx(styles.caption, className)} {...props} />
)

export { TableBody, TableCaption, TableCell, Table, TableFooter, TableHead, TableHeader, TableRow }
