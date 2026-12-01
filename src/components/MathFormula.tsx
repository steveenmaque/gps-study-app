interface MathFormulaProps {
  lhs: string;
  num: string;
  den?: string;
  result?: string;
}

export function MathFormula({ lhs, num, den, result }: MathFormulaProps) {
  return (
    <div className="formula-scroll rounded-lg border border-slate-700/80 bg-[#0B1120] px-3 py-2.5">
      <div className="inline-flex items-center gap-2.5 font-mono text-sm sm:text-base text-slate-100 whitespace-nowrap">
        <span className="font-semibold text-sky-300">{lhs}</span>
        <span className="text-slate-400">=</span>
        {den ? (
          <span className="inline-flex flex-col items-center leading-tight">
            <span className="border-b border-slate-500 px-2 pb-0.5">{num}</span>
            <span className="px-2 pt-0.5 text-slate-300">{den}</span>
          </span>
        ) : (
          <span>{num}</span>
        )}
        {result !== undefined && (
          <>
            <span className="text-slate-400">=</span>
            <span className="rounded bg-emerald-950/70 border border-emerald-700/60 px-2 py-0.5 text-emerald-300 font-bold">
              {result}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
