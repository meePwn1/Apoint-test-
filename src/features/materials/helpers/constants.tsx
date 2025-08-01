import type { MaterialsResponse } from '@/features/materials/api'
import type { ColumnDef } from '@/features/materials/helpers'
import { Minus, Plus } from 'lucide-react'

export const totalKeys = [
	'remind_start_amount',
	'remind_start_sum',
	'remind_income_amount',
	'remind_income_sum',
	'remind_outgo_amount',
	'remind_outgo_sum',
	'remind_end_amount',
	'remind_end_sum',
]

export const columns: ColumnDef<MaterialsResponse>[] = [
	{
		key: 'name',
		header: ({ onToggleAll, isAllExpanded }) => (
			<div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
				<button
					onClick={onToggleAll}
					style={{
						padding: '4px',
						backgroundColor: 'transparent',
						border: 'none',
						borderRadius: '4px',
						fontSize: '12px',
						cursor: 'pointer',
					}}
					onMouseEnter={e => ((e.target as HTMLElement).style.backgroundColor = '#e5e7eb')}
					onMouseLeave={e => ((e.target as HTMLElement).style.backgroundColor = 'transparent')}
				>
					{isAllExpanded ? '👇' : '👉'}
				</button>
				Наименование
			</div>
		),
		cell: ({ row, onToggle }) => (
			<div
				style={{
					paddingLeft: `${row.depth * 1}rem`,
					display: 'flex',
					alignItems: 'center',
					gap: '8px',
				}}
			>
				{row.canExpand ? (
					<button
						onClick={() => onToggle(row.id)}
						style={{
							padding: '4px',
							backgroundColor: '#e9e9e9',
							border: '1px solid #d1d5db',
							cursor: 'pointer',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							width: '20px',
							height: '20px',
						}}
					>
						{row.isExpanded ? <Minus size={10} /> : <Plus size={10} />}
					</button>
				) : (
					<span style={{ fontWeight: 600 }}>{row.type === 'leaf' ? `${row.leafNumber}.` : ''}</span>
				)}
				<span
					style={{
						fontWeight:
							row.type === 'total'
								? '700'
								: row.type === 'parent'
								? '700'
								: row.type === 'category'
								? '700'
								: row.type === 'item'
								? '600'
								: 'normal',
						color:
							row.type === 'total'
								? '#2563eb'
								: row.type === 'parent'
								? '#059669'
								: row.type === 'category'
								? 'inherit'
								: 'inherit',
					}}
				>
					{row.name}
				</span>
			</div>
		),
	},
	{
		key: 'code',
		header: () => 'Артикул',
		cell: ({ row }) => row.getValue('code') || '',
	},
	{
		key: 'last_price',
		header: () => 'Цена учетная',
		cell: ({ row }) => {
			const price = row.getValue('last_price')
			return price ? price.toLocaleString() : ''
		},
	},
	// Группа "Сальдо начало периода"
	{
		key: 'period_start',
		header: () => 'Сальдо начало периода',
		columns: [
			{
				key: 'remind_start_amount',
				header: () => 'Кол-во',
				cell: ({ row }) => {
					const amount = row.getValue('remind_start_amount')
					return amount ? amount.toLocaleString() : '0'
				},
			},
			{
				key: 'remind_start_sum',
				header: () => 'Сумма',
				cell: ({ row }) => {
					const sum = row.getValue('remind_start_sum')
					return sum ? sum.toLocaleString() : '0'
				},
			},
		],
	},
	// Группа "Приход"
	{
		key: 'income',
		header: () => 'Приход',
		columns: [
			{
				key: 'remind_income_amount',
				header: () => 'Кол-во',
				cell: ({ row }) => {
					const amount = row.getValue('remind_income_amount')
					return amount ? amount.toLocaleString() : '0'
				},
			},
			{
				key: 'remind_income_sum',
				header: () => 'Сумма',
				cell: ({ row }) => {
					const sum = row.getValue('remind_income_sum')
					return sum ? sum.toLocaleString() : '0'
				},
			},
		],
	},
	// Группа "Расход"
	{
		key: 'outgo',
		header: () => 'Расход',
		columns: [
			{
				key: 'remind_outgo_amount',
				header: () => 'Кол-во',
				cell: ({ row }) => {
					const amount = row.getValue('remind_outgo_amount')
					return amount ? amount.toLocaleString() : '0'
				},
			},
			{
				key: 'remind_outgo_sum',
				header: () => 'Сумма',
				cell: ({ row }) => {
					const sum = row.getValue('remind_outgo_sum')
					return sum ? sum.toLocaleString() : '0'
				},
			},
		],
	},
	// Группа "Сальдо на конец периода"
	{
		key: 'period_end',
		header: () => 'Сальдо на конец периода',
		columns: [
			{
				key: 'remind_end_amount',
				header: () => 'Кол-во',
				cell: ({ row }) => {
					const amount = row.getValue('remind_end_amount')
					return amount ? amount.toLocaleString() : '0'
				},
			},
			{
				key: 'remind_end_sum',
				header: () => 'Сумма',
				cell: ({ row }) => {
					const sum = row.getValue('remind_end_sum')
					return sum ? sum.toLocaleString() : '0'
				},
			},
		],
	},
]
