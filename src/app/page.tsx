import Link from "next/link";
import {
  Shirt,
  Droplets,
  Store,
  ShieldCheck,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";

const FEATURES = [
  {
    icon: Shirt,
    title: "Archivo Técnico de Prendas",
    description:
      "Registra jeans selvedge, Type I/II/III jackets y camisas pesadas con gramaje exacto (oz/g), corte, cintura/largo y catálogo curado de casas japonesas y americanas.",
  },
  {
    icon: Clock,
    title: "Posturas, Almacenamiento & Ventilación",
    description:
      "Desglosa cada jornada por actividad (oficina, moto, caminata, taller), horas reales de fricción, modo de colgado/doblado y horas de ventilador.",
  },
  {
    icon: Droplets,
    title: "Timelines Separados de Lavados",
    description:
      "Tus soakings, lavados a mano en tina, cepillados en seco y aditivos nunca quedan enterrados entre cientos de posturas diarias.",
  },
  {
    icon: Store,
    title: "Market para Puristas",
    description:
      "Compra, vende o intercambia piezas de mezclilla cruda y otros tipos de telas con historial transparente de usos, lavados y medidas reales.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="denim-texture text-white relative overflow-hidden border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-28 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-amber-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-selvedge" />
              Bitácora de evolución para Raw &amp; Selvedge Denim
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
              Cada postura cuenta la historia de tu{" "}
              <span className="text-copper-light">índigo.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              Documenta con precisión artesanal tus jeans de alto gramaje,
              chaquetas y camisas de mezclilla y otros tipos de telas. Mide horas reales de desgaste,
              espacia tus remojos y conecta con coleccionistas en el Market.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link href="/garments" className="btn-copper !px-6 !py-3 !text-base">
                Abrir mi armario
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/report"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 py-3 text-base font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                Registrar postura hoy
              </Link>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-300/90">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                RLS estricto por usuario + fotos privadas
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-5 w-5 rounded bg-white p-0.5 inline-flex items-center justify-center">
                  <img
                    src="/images/q-logo.png"
                    alt="Calidad QCI Labs"
                    className="h-full w-full object-contain"
                  />
                </span>
                Respaldado por QCI Labs
              </span>
            </div>
          </div>

          {/* Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-slate-950/70 p-6 backdrop-blur-md shadow-2xl selvedge-edge pl-7 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-copper-light font-semibold">
                    Prenda activa en rotación
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-white mt-0.5">
                    Iron Heart · IH-634S
                  </h2>
                  <p className="text-xs text-slate-400">
                    21oz Japanese Selvedge · RAW · W32 L34
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  En rotación
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-[11px] text-slate-400">Posturas</p>
                  <p className="text-xl font-bold text-white mt-0.5">142</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-[11px] text-slate-400">Horas reales</p>
                  <p className="text-xl font-bold text-white mt-0.5">1,284h</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-[11px] text-slate-400">Soaks / Lavados</p>
                  <p className="text-xl font-bold text-copper-light mt-0.5">2</p>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Progreso hacia próximo lavado sugerido (180 usos)</span>
                  <span className="font-mono font-semibold">79%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[79%] rounded-full bg-gradient-to-r from-copper to-amber-400" />
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs text-slate-400">
                <span>Último cuidado: Cold soak + Samurai Soap</span>
                <Link
                  href="/report"
                  className="text-copper-light hover:underline font-medium"
                >
                  Ver bitácora →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-20 space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Diseñado para entusiastas del fade
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            Todo lo que necesitas para documentar whiskers, honeycombs y roping
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Funciona de inmediato en modo local de prueba o conectado a tu
            proyecto Supabase con seguridad Row-Level Security.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="card-surface p-6 space-y-3 hover:shadow-md transition-shadow selvedge-edge pl-7"
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg text-foreground">
                  {feat.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
