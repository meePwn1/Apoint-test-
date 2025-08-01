import type { MaterialsResponse } from '@/features/materials/api'
import type { ColumnDef, FlatColumn, HeaderGroup } from '@/features/materials/helpers'

export const getHeaderGroup = <T extends MaterialsResponse>(columns: ColumnDef<T>[]): HeaderGroup => {
	const allColumns: FlatColumn[] = []
	const leafColumns: FlatColumn[] = []

	const getMaxDepth = (cols: ColumnDef<T>[], depth = 0): number => {
		return Math.max(depth, ...cols.map(col => (col.columns ? getMaxDepth(col.columns, depth + 1) : depth)))
	}

	const maxDepth = getMaxDepth(columns)

	const processColumns = (cols: ColumnDef<T>[], depth = 0, parentId?: string): void => {
		cols.forEach((col, index) => {
			const id = col.key || `col-${depth}-${index}`

			const getColSpan = (column: ColumnDef<T>): number => {
				if (!column.columns || column.columns.length === 0) {
					return 1
				}
				return column.columns.reduce((sum, child) => sum + getColSpan(child), 0)
			}

			const colSpan = getColSpan(col)
			const isLeaf = !col.columns || col.columns.length === 0
			const rowSpan = isLeaf ? maxDepth - depth + 1 : 1

			const flatCol: FlatColumn = {
				id: id as string,
				key: col.key as string,
				header: col.header,
				cell: col.cell,
				depth,
				colSpan,
				rowSpan,
				parentId,
				isLeaf,
			}

			allColumns.push(flatCol)

			if (isLeaf) {
				leafColumns.push(flatCol)
			}

			if (col.columns) {
				processColumns(col.columns, depth + 1, id as string)
			}
		})
	}

	processColumns(columns)

	const headerRows: FlatColumn[][] = []
	for (let i = 0; i <= maxDepth; i++) headerRows[i] = []
	allColumns.forEach(col => headerRows[col.depth].push(col))

	return {
		headerRows: headerRows.filter(row => row.length > 0),
		leafColumns,
		maxDepth,
	}
}
