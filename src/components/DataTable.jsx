import React, { useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'

const DataTable = ({ data, columns, variant = 'default' }) => {
  const [sortConfig, setSortConfig] = useState(null)

  const handleSort = (key) => {
    let direction = 'ascending'
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending'
    }
    setSortConfig({ key, direction })
  }

  const sortedData = React.useMemo(() => {
    if (!sortConfig) return data
    
    return [...data].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? -1 : 1
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? 1 : -1
      }
      return 0
    })
  }, [data, sortConfig])

  const getSortIcon = (key) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ChevronUp className="h-4 w-4 text-muted opacity-0 group-hover:opacity-100" />
    }
    return sortConfig.direction === 'ascending' 
      ? <ChevronUp className="h-4 w-4 text-text" />
      : <ChevronDown className="h-4 w-4 text-text" />
  }

  return (
    <div className="overflow-hidden rounded-lg border border-muted/20">
      <table className="min-w-full divide-y divide-muted/20">
        <thead className="bg-background/50">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={`group px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider ${
                  column.sortable ? 'cursor-pointer hover:bg-muted/10' : ''
                }`}
                onClick={column.sortable ? () => handleSort(column.key) : undefined}
              >
                <div className="flex items-center space-x-1">
                  <span>{column.header}</span>
                  {column.sortable && getSortIcon(column.key)}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-surface divide-y divide-muted/20">
          {sortedData.map((row, index) => (
            <tr key={index} className="hover:bg-background/50 transition-colors">
              {columns.map((column) => (
                <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm">
                  {column.render ? column.render(row[column.key], row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable