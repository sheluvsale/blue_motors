import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

export default function LoanCalculator() {
  const [amount, setAmount] = useState(150000);
  const [months, setMonths] = useState(12);
  const [rate, setRate] = useState(1.5);

  const { monthly, total } = useMemo(() => {
    const monthlyRate = rate / 100;
    const monthlyPayment =
      monthlyRate === 0
        ? amount / months
        : (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);
    return {
      monthly: Math.round(monthlyPayment),
      total: Math.round(monthlyPayment * months),
    };
  }, [amount, months, rate]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("es-DO", {
      style: "currency",
      currency: "DOP",
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <div className="animate-fade-in rounded-3xl border border-white/10 bg-blue-900 p-6 text-white shadow-2xl sm:p-10">
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-xl bg-accent p-3 text-blue-950">
          <Calculator size={24} />
        </div>
        <div>
          <h3 className="text-2xl font-bold">Simulador de cuotas</h3>
          <p className="text-sm text-slate-300">
            Calcula una estimación de tu financiamiento.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">
            Monto a financiar
          </label>
          <input
            type="range"
            min={50000}
            max={500000}
            step={5000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full accent-accent"
          />
          <div className="text-lg font-semibold text-accent">{fmt(amount)}</div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">
            Plazo (meses)
          </label>
          <input
            type="range"
            min={6}
            max={36}
            step={6}
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className="w-full accent-accent"
          />
          <div className="text-lg font-semibold text-accent">
            {months} meses
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">
            Tasa mensual estimada (%)
          </label>
          <input
            type="range"
            min={0.5}
            max={4}
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full accent-accent"
          />
          <div className="text-lg font-semibold text-accent">{rate}%</div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 rounded-2xl bg-white/5 p-6 sm:grid-cols-2">
        <div>
          <p className="text-sm text-slate-300">Cuota mensual aproximada</p>
          <p className="text-3xl font-extrabold text-accent">{fmt(monthly)}</p>
        </div>
        <div>
          <p className="text-sm text-slate-300">Total estimado a pagar</p>
          <p className="text-3xl font-extrabold text-white">{fmt(total)}</p>
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        Esta es una estimación. Las condiciones reales dependen de tu historial
        y aprobación. Escríbenos para una cotización formal.
      </p>
    </div>
  );
}
