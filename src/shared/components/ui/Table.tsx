import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type TableColumn<T> = {
  key: string;
  header: ReactNode;
  width?: string;
  align?: "left" | "center" | "right";
  render: (row: T, index: number) => ReactNode;
  cellClassName?: string;
};

type TableProps<T> = {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: (row: T, index: number) => string;
  emptyState?: ReactNode;
  className?: string;
  tableClassName?: string;
};

function getAlignmentClass(align?: "left" | "center" | "right") {
  if (align === "center") return "text-center";
  if (align === "right") return "text-right";
  return "text-left";
}

export default function Table<T>({
  columns,
  data,
  rowKey,
  emptyState,
  className,
  tableClassName,
}: TableProps<T>) {
  if (!data.length && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div
      data-hover="card"
      className={cn(
        "overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm",
        className,
      )}
    >
      <div className="scrollbar-hidden overflow-x-auto">
        <table className={cn("min-w-full border-collapse", tableClassName)}>
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    "whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:px-5",
                    getAlignmentClass(column.align),
                  )}
                  style={column.width ? { width: column.width } : undefined}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((row, rowIndex) => (
              <tr
                key={rowKey(row, rowIndex)}
                className="border-t border-slate-100 transition hover:bg-slate-50/70"
                data-hover="row"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      "px-4 py-4 text-sm text-slate-700 sm:px-5",
                      getAlignmentClass(column.align),
                      column.cellClassName,
                    )}
                  >
                    {column.render(row, rowIndex)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
