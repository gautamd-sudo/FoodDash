import React, { useState } from 'react';
import { Typography } from '../../tokens';
import { Button } from '../Button/Button';

export interface Column {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (row: any) => React.ReactNode;
}

export interface TableProps {
  columns: Column[];
  data: any[];
  onRowClick?: (row: any) => void;
  // Sorting
  defaultSortKey?: string;
  onSortChange?: (key: string, direction: 'asc' | 'desc') => void;
  // Pagination
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

export const Table: React.FC<TableProps> = ({
  columns,
  data,
  onRowClick,
  defaultSortKey,
  onSortChange,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}) => {
  const [sortKey, setSortKey] = useState<string | undefined>(defaultSortKey);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const handleHeaderClick = (column: Column) => {
    if (!column.sortable) return;

    let newDir: 'asc' | 'desc' = 'asc';
    if (sortKey === column.key) {
      newDir = sortDir === 'asc' ? 'desc' : 'asc';
    }

    setSortKey(column.key);
    setSortDir(newDir);

    if (onSortChange) {
      onSortChange(column.key, newDir);
    }
  };

  const containerStyle: React.CSSProperties = {
    width: '100%',
    overflowX: 'auto',
    backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
    borderRadius: '8px',
    border: '1px solid var(--color-outline-variant, #bbcbba)',
  };

  const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    fontFamily: Typography.fontFamily,
    fontSize: '14px',
  };

  const headerRowStyle: React.CSSProperties = {
    borderBottom: '2px solid var(--color-outline, #6c7b6c)',
    backgroundColor: 'var(--color-surface-container-low, #f3f3f6)',
  };

  const headerCellStyle = (column: Column): React.CSSProperties => ({
    padding: '16px 20px',
    fontWeight: '600',
    color: 'var(--color-on-surface, #1a1c1e)',
    cursor: column.sortable ? 'pointer' : 'default',
    userSelect: 'none',
  });

  const rowStyle = (index: number): React.CSSProperties => ({
    borderBottom: '1px solid var(--color-outline-variant, #bbcbba)',
    cursor: onRowClick ? 'pointer' : 'default',
    transition: 'background-color 0.15s ease',
    backgroundColor:
      index % 2 === 0
        ? 'var(--color-surface-container-lowest)'
        : 'var(--color-surface-container-lowest)', // Simple white rows matching spec
  });

  const cellStyle: React.CSSProperties = {
    padding: '16px 20px',
    color: 'var(--color-on-surface-variant, #3c4a3d)',
  };

  const paginationStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 24px',
    borderTop: '1px solid var(--color-outline-variant, #bbcbba)',
    backgroundColor: 'var(--color-surface-container-lowest)',
  };

  return (
    <div style={containerStyle}>
      <table style={tableStyle}>
        <thead>
          <tr style={headerRowStyle}>
            {columns.map((column) => (
              <th
                key={column.key}
                style={headerCellStyle(column)}
                onClick={() => handleHeaderClick(column)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {column.label}
                  {column.sortable && sortKey === column.key && (
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                      {sortDir === 'asc' ? 'arrow_upward' : 'arrow_downward'}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                style={{ ...cellStyle, textAlign: 'center', padding: '32px' }}
              >
                No records found.
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr
                key={row.id || index}
                style={rowStyle(index)}
                onClick={() => onRowClick && onRowClick(row)}
                className="fooddash-table-row"
              >
                {columns.map((column) => (
                  <td key={column.key} style={cellStyle}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>

      {onPageChange && totalPages > 1 && (
        <div style={paginationStyle}>
          <span style={{ color: 'var(--color-on-surface-variant)' }}>
            Page {currentPage} of {totalPages}
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button
              size="sm"
              variant="outline"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
            >
              Previous
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(currentPage + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
