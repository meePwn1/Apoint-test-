import type { MaterialsResponse } from '@/features/materials/api'

export interface ExpandedItem {
	id: string
	name: string
	type: 'parent' | 'category' | 'item' | 'leaf' | 'total'
	children?: ExpandedItem[]
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	[key: string]: any
}

export interface FlatRow extends ExpandedItem {
	depth: number
	canExpand: boolean
	isExpanded: boolean
	isVisible: boolean
}

interface CellContext {
	row: FlatRow & {
		getValue: (keys: keyof MaterialsResponse) => MaterialsResponse[keyof MaterialsResponse]
		leafNumber?: number
	}
	onToggle: (id: string) => void
}

interface HeaderContext {
	onToggleAll: () => void
	isAllExpanded: boolean
}

export interface ColumnDef<T, K extends keyof T = keyof T> {
	key: T[K]
	header: string | ((context: HeaderContext) => React.ReactNode)
	cell?: (context: CellContext) => React.ReactNode
	columns?: ColumnDef<T>[]
}

export interface FlatColumn {
	id: string
	key: string
	header: string | ((context: HeaderContext) => React.ReactNode)
	cell?: (context: CellContext) => React.ReactNode
	depth: number
	colSpan: number
	rowSpan: number
	parentId?: string
	isLeaf: boolean
}

export interface HeaderGroup {
	headerRows: FlatColumn[][]
	leafColumns: FlatColumn[]
	maxDepth: number
}
