import type { ReactNode } from "react";

export type DataTableColumn<Row> = {
  key: keyof Row | string;
  header: string;
  render?: (row: Row) => ReactNode;
};

type DataTableProps<Row> = {
  columns: DataTableColumn<Row>[];
  rows: Row[];
};

export function DataTable<Row extends { id: string }>({ columns, rows }: DataTableProps<Row>) {
  return (
    <div className="overflow-hidden rounded-soft border border-archive-line bg-white/48">
      <table className="w-full border-collapse text-left">
        <thead className="bg-oat/72 text-[12px] text-muted">
          <tr>
            {columns.map((column) => (
              <th key={String(column.key)} className="px-4 py-3 font-semibold">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-archive-line text-[14px] text-ink">
          {rows.map((row) => (
            <tr key={row.id} className="transition hover:bg-paper hover:shadow-[inset_3px_0_0_rgba(79,111,84,0.42)]">
              {columns.map((column) => (
                <td key={String(column.key)} className="px-4 py-4 align-middle">
                  {column.render ? column.render(row) : String(row[column.key as keyof Row] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
