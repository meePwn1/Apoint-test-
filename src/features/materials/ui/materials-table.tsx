import type { MaterialsResponse } from '@/features/materials/api'
import { type ColumnDef } from '@/features/materials/helpers'
import { useMaterialsTable } from '@/features/materials/hooks/use-matatials-table'
import { getRowStyles } from '@/features/materials/utils'

const groupFields = ['parent', 'category']
const sumFields: string[] = [
	'remind_start_amount',
	'remind_start_sum',
	'remind_income_amount',
	'remind_income_sum',
	'remind_outgo_amount',
	'remind_outgo_sum',
	'remind_end_amount',
	'remind_end_sum',
]

type Props<T> = {
	data: T[]
	columns: ColumnDef<T>[]
}

export const MaterialsTable = <T extends MaterialsResponse>({ columns, data }: Props<T>) => {
	const { flatRows, headerRows, leafColumns, toggleExpanded, toggleAll, isAllExpanded } = useMaterialsTable({
		data,
		groupFields,
		sumFields,
		columns,
	})

	return (
		<div style={{ width: '100%', overflowX: 'auto' }}>
			<table
				style={{
					width: '100%',
					borderCollapse: 'collapse',
					border: '1px solid #d1d5db',
					fontSize: '14px',
				}}
			>
				<thead style={{ backgroundColor: '#f9fafb' }}>
					{headerRows.map((row, rowIndex) => (
						<tr key={rowIndex}>
							{row.map(col => (
								<th
									key={col.id}
									colSpan={col.colSpan}
									rowSpan={col.rowSpan}
									style={{
										border: '1px solid #d1d5db',
										padding: '8px',
										textAlign: 'center',
										fontWeight: '600',
										backgroundColor: '#f3f4f6',
									}}
								>
									{typeof col.header === 'function'
										? col.header({ onToggleAll: toggleAll, isAllExpanded })
										: col.header}
								</th>
							))}
						</tr>
					))}
				</thead>
				<tbody>
					{flatRows
						.filter(row => row.isVisible)
						.map((row, rowIndex) => {
							const rowStyles = getRowStyles(row.type)
							return (
								<tr key={row.id} style={rowStyles}>
									{leafColumns.map(col => (
										<td
											key={col.key}
											style={{
												border: '1px solid #d1d5db',
												padding: '8px 4px',
												textAlign: 'right',
											}}
										>
											<div style={{ textAlign: col.key === 'name' ? 'left' : 'right' }}>
												{col.cell?.({ row: { ...row, getValue: key => row[key] }, onToggle: toggleExpanded })}
											</div>
										</td>
									))}
								</tr>
							)
						})}
				</tbody>
			</table>
		</div>
	)
}
