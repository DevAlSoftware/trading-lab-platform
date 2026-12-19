import { cn } from "./cn";

export interface Column<Row> {
  key: string;
  header: string;
  cell: (row: Row) => React.ReactNode;
  align?: "right";
  /** Columna destacada (p. ej. el plan recomendado). */
  highlight?: boolean;
  /** La celda es el encabezado de su fila. */
  rowHeader?: boolean;
}

export function Table<Row>({
  caption,
  columns,
  rows,
  rowKey,
}: {
  caption: string;
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
}) {
  const cellClasses = (column: Column<Row>) =>
    cn(
      "px-4 py-3",
      column.align === "right" ? "text-right" : "text-left",
      column.highlight && "bg-marea",
    );
  return (
    <div className="overflow-x-auto rounded-notice border border-linea">
      <table className="w-full min-w-[32rem] border-collapse text-[15px] tabular-nums">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-linea">
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  cellClasses(column),
                  "font-medium",
                  column.highlight ? "text-lampara" : "text-bruma",
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className="border-b border-linea last:border-0">
              {columns.map((column) =>
                column.rowHeader ? (
                  <th
                    key={column.key}
                    scope="row"
                    className={cn(cellClasses(column), "font-medium")}
                  >
                    {column.cell(row)}
                  </th>
                ) : (
                  <td key={column.key} className={cellClasses(column)}>
                    {column.cell(row)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
