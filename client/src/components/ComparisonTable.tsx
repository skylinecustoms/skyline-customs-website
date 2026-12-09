/**
 * The side-by-side table shared by the comparison pages and the full front
 * guide (partial vs full front vs extended lives inside the guide now).
 */
import { Check, Minus, X } from "lucide-react";
import type { Cell, ComparisonColumn, ComparisonRow } from "@/components/ComparisonPage";

export function Mark({ cell }: { cell: Cell }) {
  const icon =
    cell.mark === "yes" ? <Check className="w-4 h-4 text-green-400 shrink-0" /> :
    cell.mark === "no" ? <X className="w-4 h-4 text-red-400 shrink-0" /> :
    cell.mark === "partial" ? <Minus className="w-4 h-4 text-yellow-400 shrink-0" /> : null;
  return (
    <span className="inline-flex items-start gap-2">
      {icon && <span className="mt-0.5">{icon}</span>}
      <span>{cell.text}</span>
    </span>
  );
}

export default function ComparisonTable({ columns, rows, caption }: { columns: ComparisonColumn[]; rows: ComparisonRow[]; caption?: string }) {
  return (
    <div className="overflow-x-auto -mx-4 px-4">
      <table className="w-full min-w-[640px] text-sm border-collapse">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-zinc-700">
            <th className="text-left text-zinc-400 font-normal py-3 pr-4 w-[22%]">Factor</th>
            {columns.map((c) => (
              <th key={c.key} className="text-left text-white font-bold py-3 pr-4">{c.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-zinc-800 align-top">
              <th scope="row" className="text-left text-zinc-300 font-semibold py-4 pr-4">{r.label}</th>
              {columns.map((c) => (
                <td key={c.key} className="text-zinc-400 py-4 pr-4 leading-relaxed"><Mark cell={r.cells[c.key]} /></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
