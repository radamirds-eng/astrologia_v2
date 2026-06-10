import type { ReactNode } from "react";

type DataTableProps<T> = {
  columns: string[];
  rows: T[];
  renderRow: (row: T) => ReactNode;
};

export function DataTable<T>({ columns, rows, renderRow }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line">
      <table className="min-w-full divide-y divide-line text-left text-sm">
        <thead className="bg-panel text-xs uppercase tracking-normal text-slate-500">
          <tr>
            {columns.map((column) => (
              <th key={column} className="whitespace-nowrap px-4 py-3 font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line bg-white">{rows.map(renderRow)}</tbody>
      </table>
    </div>
  );
}
