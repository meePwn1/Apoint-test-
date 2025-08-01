import type { MaterialsResponse } from '@/features/materials/api'
import type { ColumnDef, ExpandedItem, FlatColumn, FlatRow } from '@/features/materials/helpers'
import {
	calculateExpandableGroupTotals,
	calculateTotals,
	getAllExpandableIds,
	getHeaderGroup,
	getTransformedData,
} from '@/features/materials/utils'
import { useCallback, useMemo, useState } from 'react'

type Props<T> = {
	data: T[]
	groupFields: string[]
	sumFields: string[]
	columns: ColumnDef<T>[]
}

type ReturnType = {
	flatRows: FlatRow[]
	headerRows: FlatColumn[][]
	leafColumns: FlatColumn[]
	toggleExpanded: (id: string) => void
	toggleAll: () => void
	isAllExpanded: boolean
}
export const useMaterialsTable = <T extends MaterialsResponse>({
	data,
	groupFields,
	sumFields,
	columns,
}: Props<T>): ReturnType => {
	const [expanded, setExpanded] = useState<Record<string, boolean>>({})

	const hierarchyData = useMemo(() => {
		return getTransformedData(data, groupFields)
	}, [data, groupFields])

	const createFlatRows = useCallback(
		(items: ExpandedItem[], depth = 0, parentExpanded = true): FlatRow[] => {
			const rows: FlatRow[] = []

			const processItems = (items: ExpandedItem[], depth: number, parentExpanded: boolean): void => {
				// Счетчик для leaf элементов на текущем уровне
				let leafCounter = 1

				items.forEach(item => {
					const itemTotals = calculateExpandableGroupTotals(item, sumFields)

					const row: FlatRow = {
						...item,
						...itemTotals,
						depth,
						canExpand: !!item.children,
						isExpanded: expanded[item.id] || false,
						isVisible: parentExpanded,
						leafNumber: item.type === 'leaf' ? leafCounter++ : undefined,
					}

					rows.push(row)

					if (item.children && row.isExpanded && parentExpanded) {
						processItems(item.children, depth + 1, true)
					}
				})
			}

			processItems(items, depth, parentExpanded)
			return rows
		},
		[expanded, sumFields]
	)

	const flatRows = useMemo(() => {
		const dataRows = createFlatRows(hierarchyData)
		const grandTotal = calculateTotals(hierarchyData, sumFields)

		const totalRow: FlatRow = {
			id: 'total',
			name: 'Итог',
			type: 'total',
			depth: 0,
			canExpand: false,
			isExpanded: false,
			isVisible: true,
			...grandTotal,
		}

		return [totalRow, ...dataRows]
	}, [hierarchyData, createFlatRows, sumFields])

	const toggleExpanded = useCallback((id: string): void => {
		setExpanded(prev => ({
			...prev,
			[id]: !prev[id],
		}))
	}, [])

	const toggleAll = useCallback((): void => {
		const allExpandableIds = getAllExpandableIds(hierarchyData)
		const hasExpanded = allExpandableIds.some(id => expanded[id])

		if (hasExpanded) {
			setExpanded({})
		} else {
			const newExpanded: Record<string, boolean> = {}
			allExpandableIds.forEach(id => {
				newExpanded[id] = true
			})
			setExpanded(newExpanded)
		}
	}, [hierarchyData, expanded])

	const isAllExpanded = useMemo(() => {
		const allExpandableIds = getAllExpandableIds(hierarchyData)
		return allExpandableIds.length > 0 && allExpandableIds.every(id => expanded[id])
	}, [hierarchyData, expanded])

	const { headerRows, leafColumns } = useMemo(() => {
		return getHeaderGroup(columns)
	}, [columns])

	return {
		flatRows,
		headerRows,
		leafColumns,
		toggleExpanded,
		toggleAll,
		isAllExpanded,
	}
}
