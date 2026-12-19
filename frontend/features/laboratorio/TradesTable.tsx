import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Table } from "@/components/ui/Table";
import type { Trade } from "@/lib/api";
import { formatNumber, formatShortDate } from "@/lib/format";

const RECENT = 10;
const EXIT_REASONS: Record<string, string> = {
  stop_loss: "Stop",
  take_profit: "Objetivo",
  rule_exit: "Regla de salida",
  end_of_data: "Fin de los datos",
};

function Signed({ value, digits }: { value: number; digits: number }) {
  const text = new Intl.NumberFormat("es-CO", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
    signDisplay: "exceptZero",
  }).format(value);
  return <span className={value < 0 ? "text-coral" : "text-bahia"}>{text}</span>;
}

export function TradesTable({ trades, total }: { trades: Trade[]; total: number }) {
  const [all, setAll] = useState(false);
  if (trades.length === 0) {
    return <p className="text-sm text-bruma">La estrategia no abrió ninguna operación.</p>;
  }
  return (
    <>
      <div className={all ? "max-h-[28rem] overflow-auto" : undefined}>
        <Table
          caption="Operaciones"
          rows={all ? trades : trades.slice(-RECENT)}
          rowKey={(t) => `${t.entry_time}-${t.side}`}
          columns={[
            { key: "entry", header: "Entrada", cell: (t) => formatShortDate(t.entry_time) },
            { key: "side", header: "Lado", cell: (t) => (t.side === "long" ? "Largo" : "Corto") },
            {
              key: "reason",
              header: "Salida por",
              cell: (t) => EXIT_REASONS[t.exit_reason] ?? t.exit_reason,
            },
            {
              key: "r",
              header: "Resultado (R)",
              align: "right",
              cell: (t) => <Signed value={t.r_multiple} digits={1} />,
            },
            {
              key: "pnl",
              header: "Resultado (USD)",
              align: "right",
              cell: (t) => <Signed value={t.pnl} digits={0} />,
            },
          ]}
        />
      </div>
      {trades.length > RECENT && (
        <Button
          variant="secondary"
          className="self-start py-2 text-sm"
          onClick={() => setAll(!all)}
        >
          {all ? "Ver solo las últimas" : `Ver las ${formatNumber(trades.length)}`}
        </Button>
      )}
      {trades.length < total && (
        <p className="text-[13px] text-bruma">
          La API devuelve las primeras {formatNumber(trades.length)} de {formatNumber(total)}{" "}
          operaciones.
        </p>
      )}
    </>
  );
}
