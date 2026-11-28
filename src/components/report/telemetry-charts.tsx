"use client";

import type { ActivityStat, QuarterPace, StorageMode } from "@/lib/telemetry";

interface TelemetryChartsProps {
  activityStats: ActivityStat[];
  activityLabelMap: Record<string, string>;
  storageTotals: Record<StorageMode, number>;
  quarterlyPace: QuarterPace[];
  fanDays: number;
  fanTotalMin: number;
}

export function TelemetryCharts({
  activityStats,
  activityLabelMap,
  storageTotals,
  quarterlyPace,
  fanDays,
  fanTotalMin,
}: TelemetryChartsProps) {
  // Chart 1: Horizontal bar chart (X: Tiempo acumulado en horas, Y: Actividad)
  const maxActHours = Math.max(...activityStats.map((s) => s.hours), 1);

  // Chart 2: Vertical bar chart (X: Trimestre, Y: Posturas registradas)
  const maxWears = Math.max(...quarterlyPace.map((q) => q.wears), 1);

  // Chart 3: Vertical bar chart (X: Modo de almacenamiento, Y: Días de reposo)
  const storageBars: { key: StorageMode; label: string; days: number; color: string }[] = [
    { key: "guindado", label: "Guindado / colgado", days: storageTotals.guindado || 0, color: "#059669" },
    { key: "doblado", label: "Doblado 3-Fold", days: storageTotals.doblado || 0, color: "#c86d3b" },
    { key: "enrollado", label: "Enrollado", days: storageTotals.enrollado || 0, color: "#0369a1" },
  ];
  const maxStorageDays = Math.max(...storageBars.map((s) => s.days), 1);
  const totalStorageDays = storageBars.reduce((sum, s) => sum + s.days, 0);

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Chart 1: Horas por Actividad */}
        <div className="card-surface p-6 space-y-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
              Telemetría de fricción
            </span>
            <h3 className="font-serif text-lg font-bold">
              Horas acumuladas por actividad
            </h3>
          </div>

          {activityStats.length === 0 ? (
            <p className="text-sm text-muted-foreground py-8 text-center">
              Sin horas de actividad registradas todavía.
            </p>
          ) : (
            <svg
              viewBox={`0 0 540 ${Math.max(150, activityStats.length * 42 + 64)}`}
              className="w-full h-auto block"
              role="img"
              aria-label="Gráfico de horas acumuladas por actividad"
            >
              {/* Y-axis label */}
              <text
                x="14"
                y="16"
                fill="#5b6478"
                fontSize="11"
                fontWeight="700"
              >
                Eje Y: Actividad realizada
              </text>

              {/* Plot gridlines X */}
              {[0, 0.5, 1].map((frac) => {
                const x = 155 + frac * 340;
                const val = (maxActHours * frac).toFixed(1);
                const bottomY = activityStats.length * 42 + 28;
                return (
                  <g key={frac}>
                    <line
                      x1={x}
                      y1={28}
                      x2={x}
                      y2={bottomY}
                      stroke="#e4ded4"
                      strokeDasharray={frac === 0 ? undefined : "3 3"}
                    />
                    <text
                      x={x}
                      y={bottomY + 15}
                      textAnchor="middle"
                      fill="#5b6478"
                      fontSize="10"
                      fontWeight="600"
                    >
                      {val}h
                    </text>
                  </g>
                );
              })}

              {activityStats.map((stat, idx) => {
                const y = 34 + idx * 42;
                const label = activityLabelMap[stat.key] || stat.key;
                const shortLabel = label.length > 20 ? `${label.slice(0, 19)}…` : label;
                const barW = Math.max(8, (stat.hours / maxActHours) * 340);

                return (
                  <g key={stat.key}>
                    <text
                      x="148"
                      y={y + 18}
                      textAnchor="end"
                      fill="#0f172a"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {shortLabel}
                    </text>
                    <rect
                      x="155"
                      y={y + 4}
                      width="340"
                      height="20"
                      rx="6"
                      fill="#f1ede6"
                    />
                    <rect
                      x="155"
                      y={y + 4}
                      width={barW}
                      height="20"
                      rx="6"
                      fill="#142444"
                    />
                    <text
                      x={Math.min(532, 162 + barW)}
                      y={y + 18}
                      fill="#c86d3b"
                      fontSize="11"
                      fontWeight="700"
                    >
                      {stat.hours}h
                    </text>
                  </g>
                );
              })}

              {/* X-axis explicit title */}
              <text
                x="325"
                y={activityStats.length * 42 + 58}
                textAnchor="middle"
                fill="#5b6478"
                fontSize="11"
                fontWeight="700"
              >
                Eje X: Tiempo acumulado (horas)
              </text>
            </svg>
          )}
        </div>

        {/* Chart 3: Días por Modo de Almacenamiento */}
        <div className="card-surface p-6 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                Reposado y aireación
              </span>
              <h3 className="font-serif text-lg font-bold">
                Días por modo de almacenamiento
              </h3>
            </div>
            {fanDays > 0 && (
              <span className="rounded-full bg-sky-500/15 border border-sky-500/30 px-2.5 py-1 text-[11px] font-semibold text-sky-800">
                Ventilador: {fanDays}d ({Math.round(fanTotalMin / 60)}h)
              </span>
            )}
          </div>

          {totalStorageDays === 0 ? (
            <p className="text-sm text-muted-foreground py-8 text-center">
              Sin lapsos de almacenamiento calculados aún.
            </p>
          ) : (
            <svg
              viewBox="0 0 500 230"
              className="w-full h-auto block"
              role="img"
              aria-label="Gráfico de días de reposo por modo de almacenamiento"
            >
              {/* Y-axis explicit title */}
              <text
                x="-115"
                y="16"
                transform="rotate(-90)"
                textAnchor="middle"
                fill="#5b6478"
                fontSize="11"
                fontWeight="700"
              >
                Eje Y: Tiempo de reposo (días)
              </text>

              {/* Y gridlines */}
              {[0, 0.5, 1].map((frac) => {
                const y = 170 - frac * 130;
                const val = Math.round(maxStorageDays * frac);
                return (
                  <g key={frac}>
                    <line
                      x1="64"
                      y1={y}
                      x2="475"
                      y2={y}
                      stroke="#e4ded4"
                      strokeDasharray={frac === 0 ? undefined : "3 3"}
                    />
                    <text
                      x="56"
                      y={y + 4}
                      textAnchor="end"
                      fill="#5b6478"
                      fontSize="10"
                      fontWeight="600"
                    >
                      {val}d
                    </text>
                  </g>
                );
              })}

              {storageBars.map((item, idx) => {
                const colW = 76;
                const x = 96 + idx * 128;
                const barH = item.days > 0 ? Math.max(8, (item.days / maxStorageDays) * 130) : 0;
                const y = 170 - barH;
                const pct = totalStorageDays ? Math.round((item.days / totalStorageDays) * 100) : 0;

                return (
                  <g key={item.key}>
                    <text
                      x={x + colW / 2}
                      y={y - 7}
                      textAnchor="middle"
                      fill="#0f172a"
                      fontSize="11"
                      fontWeight="700"
                    >
                      {item.days}d ({pct}%)
                    </text>
                    <rect
                      x={x}
                      y={y}
                      width={colW}
                      height={barH}
                      rx="7"
                      fill={item.color}
                    />
                    <text
                      x={x + colW / 2}
                      y="190"
                      textAnchor="middle"
                      fill="#0f172a"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {item.label}
                    </text>
                  </g>
                );
              })}

              {/* X-axis explicit title */}
              <text
                x="270"
                y="218"
                textAnchor="middle"
                fill="#5b6478"
                fontSize="11"
                fontWeight="700"
              >
                Eje X: Modo de almacenamiento
              </text>
            </svg>
          )}
        </div>
      </div>

      {/* Chart 2: Ritmo de posturas por trimestre */}
      <div className="card-surface p-6 space-y-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
            Tendencia temporal
          </span>
          <h3 className="font-serif text-lg font-bold">
            Ritmo de posturas por trimestre
          </h3>
        </div>

        {quarterlyPace.length === 0 ? (
          <p className="text-sm text-muted-foreground py-8 text-center">
            Sin posturas registradas para graficar por trimestre.
          </p>
        ) : (
          <svg
            viewBox="0 0 640 225"
            className="w-full h-auto block"
            role="img"
            aria-label="Gráfico de ritmo de posturas por trimestre"
          >
            {/* Y-axis explicit title */}
            <text
              x="-105"
              y="16"
              transform="rotate(-90)"
              textAnchor="middle"
              fill="#5b6478"
              fontSize="11"
              fontWeight="700"
            >
              Eje Y: Posturas (cantidad)
            </text>

            {[0, 0.5, 1].map((frac) => {
              const y = 165 - frac * 125;
              const val = Math.round(maxWears * frac);
              return (
                <g key={frac}>
                  <line
                    x1="64"
                    y1={y}
                    x2="615"
                    y2={y}
                    stroke="#e4ded4"
                    strokeDasharray={frac === 0 ? undefined : "3 3"}
                  />
                  <text
                    x="56"
                    y={y + 4}
                    textAnchor="end"
                    fill="#5b6478"
                    fontSize="10"
                    fontWeight="600"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {quarterlyPace.map((q, idx) => {
              const areaW = 530;
              const colW = Math.min(64, Math.floor(areaW / quarterlyPace.length) - 14);
              const step = areaW / quarterlyPace.length;
              const x = 75 + idx * step + (step - colW) / 2;
              const barH = Math.max(8, (q.wears / maxWears) * 125);
              const y = 165 - barH;

              return (
                <g key={q.quarterKey}>
                  <text
                    x={x + colW / 2}
                    y={y - 7}
                    textAnchor="middle"
                    fill="#142444"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {q.wears} ({q.hours}h)
                  </text>
                  <rect
                    x={x}
                    y={y}
                    width={colW}
                    height={barH}
                    rx="6"
                    fill="#c86d3b"
                  />
                  <text
                    x={x + colW / 2}
                    y="185"
                    textAnchor="middle"
                    fill="#0f172a"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {q.label}
                  </text>
                </g>
              );
            })}

            {/* X-axis explicit title */}
            <text
              x="340"
              y="213"
              textAnchor="middle"
              fill="#5b6478"
              fontSize="11"
              fontWeight="700"
            >
              Eje X: Trimestre (Año-Trimestre)
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
