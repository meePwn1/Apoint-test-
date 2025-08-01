export const getRowStyles = (type: string): React.CSSProperties => {
	switch (type) {
		case 'total':
			return { backgroundColor: '#dbeafe', fontWeight: '700' }
		case 'parent':
			return { backgroundColor: '#dcfce7', fontWeight: '700' }
		case 'category':
			return { backgroundColor: '#dbeafe' }
		case 'item':
			return { backgroundColor: '#fefce8' }
		default:
			return { backgroundColor: '#ffffff' }
	}
}
