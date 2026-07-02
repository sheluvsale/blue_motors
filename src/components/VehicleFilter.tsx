import { useMemo, useState } from "react";
import {
  vehicles,
  formatCurrency,
  type VehicleCategory,
} from "../data/vehicles";
import { Search } from "lucide-react";

const categories: VehicleCategory[] = ["Moto", "Pasola", "Scooter"];

export default function VehicleFilter() {
  const [category, setCategory] = useState<VehicleCategory | "Todas">("Todas");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return vehicles.filter((v) => {
      const matchesCategory = category === "Todas" || v.category === category;
      const matchesQuery = v.name.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("Todas")}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              category === "Todas"
                ? "bg-blue-950 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:border-blue-950 hover:text-blue-950"
            }`}
          >
            Todas
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                category === cat
                  ? "bg-blue-950 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-blue-950 hover:text-blue-950"
              }`}
            >
              {cat}s
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar modelo..."
            className="w-full rounded-full border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-blue-950 sm:w-64"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((v) => (
          <div
            key={v.id}
            className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative flex aspect-4/3 items-center justify-center bg-linear-to-br from-slate-100 to-slate-200 text-slate-400">
              <span className="text-sm font-medium">{v.category}</span>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-blue-950">
                  {v.name}
                </h3>
                <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                  {v.year}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                Desde {formatCurrency(v.downPayment)} de inicial
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-blue-950">
                  {formatCurrency(v.price)}
                </span>
                <a
                  href={`https://wa.me/18092429549?text=Hola%20BlueMotors%2C%20me%20interesa%20la%20${encodeURIComponent(v.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-blue-950 transition hover:bg-amber-400"
                >
                  Consultar
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
          No encontramos modelos con esos filtros. Ajusta tu búsqueda.
        </div>
      )}
    </div>
  );
}
