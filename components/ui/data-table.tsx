import { cn } from '@/lib/utils'

interface DataTableProps {
  headers: string[]
  children: React.ReactNode
  emptyMessage?: string
  isEmpty?: boolean
}

export function DataTable({ headers, children, emptyMessage = 'Nenhum dado cadastrado', isEmpty }: DataTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr>
            {headers.map((header, i) => (
              <th
                key={i}
                className="border-b border-border-color px-3 py-2 text-left text-[11px] font-medium uppercase tracking-[0.06em] text-text3"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isEmpty ? (
            <tr>
              <td
                colSpan={headers.length}
                className="py-8 text-center text-[13px] text-text3"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            children
          )}
        </tbody>
      </table>
    </div>
  )
}

interface TableRowProps {
  children: React.ReactNode
  className?: string
}

export function TableRow({ children, className }: TableRowProps) {
  return (
    <tr className={cn('transition-colors hover:bg-[rgba(26,111,212,0.05)]', className)}>
      {children}
    </tr>
  )
}

interface TableCellProps {
  children: React.ReactNode
  className?: string
}

export function TableCell({ children, className }: TableCellProps) {
  return (
    <td className={cn('border-b border-[rgba(26,111,212,0.08)] px-3 py-2.5 align-middle text-text', className)}>
      {children}
    </td>
  )
}
