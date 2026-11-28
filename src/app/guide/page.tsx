import Link from "next/link";
import {
  BookOpen,
  ShieldCheck,
  Shirt,
  Clock,
  Droplets,
  BarChart3,
  Camera,
  Store,
  Layers,
} from "lucide-react";

const GUIDE_SECTIONS = [
  {
    icon: ShieldCheck,
    title: "1. Arquitectura Online, Privacidad y Cero Metadatos GPS",
    points: [
      "En modo online (Supabase), tus prendas, posturas y lavados están aislados por políticas Row-Level Security (RLS) vinculadas exclusivamente a tu cuenta.",
      "Todas las fotografías pasan por un lienzo local (<canvas>) antes de subirse o guardarse, eliminando automáticamente metadatos EXIF, modelo de cámara y coordenadas GPS.",
      "En Supabase Storage las imágenes residen en un bucket privado y se muestran únicamente mediante URLs firmadas de expiración corta.",
    ],
  },
  {
    icon: Shirt,
    title: "2. Gestión de Prendas, Telas, Marcas y Modelos (Ronaldgr / SCM)",
    points: [
      "Soporta jeans, chaquetas (denim, cuero, canvas, otro), camisas de mezclilla y cualquier otro tipo de prenda o tejido (twill, ripstop, sarga).",
      "El catálogo incluye casas clásicas y sastrería a medida al final de la lista (Ronaldgr con modelo SCM). Además, cualquier nueva marca o modelo que escribas se guarda permanentemente en tu lista para futuras prendas.",
      "Activa: la prenda actualmente en rotación principal. En pausa: prendas descansando temporalmente. Archivada: piezas jubiladas que conservan todo su historial y galería.",
    ],
  },
  {
    icon: Clock,
    title: "3. Posturas Diarias y Desglose Multi-Actividad",
    points: [
      "Registra la fecha y suma tantos tramos de actividad como necesites en el mismo día (Oficina, Bicicleta, Moto, Senderismo, Taller, etc.) en horas y minutos reales.",
      "Selecciona el modo de reposo al quitarte la prenda: Guindado / colgado, Doblado 3-Fold o Enrollado, más aireación asistida con ventilador.",
    ],
  },
  {
    icon: Layers,
    title: "4. ¿Cómo se Calculan los Lapsos de Almacenamiento?",
    points: [
      "Cada evento de postura guarda el modo de reposo elegido; ese modo rige continuamente hasta la fecha del siguiente evento registrado (postura o lavado).",
      "El último evento de tu historial permanece como un lapso abierto acumulando días automáticamente hasta la fecha de hoy.",
      "Así podés comparar con precisión cuántos días pasó la prenda colgada ventilándose frente a días doblada o enrollada.",
    ],
  },
  {
    icon: Droplets,
    title: "5. Timelines Separados: Lavados, Reparaciones y Modificaciones",
    points: [
      "A diferencia de un historial mezclado, tus remojos (soaking), lavados en tina, lavadora delicada, cepillado, reparaciones (zurcido/darning, entrepierna, sashiko, herrajes) y modificaciones de sastrería (ruedo chainstitch, tapering, cintura) tienen su propio timeline independiente.",
      "Para cada reparación o modificación puedes registrar el tipo de intervención, el sastre o taller (ej. Ronaldgr, Self Edge), el costo, notas técnicas y fotos del antes/después sin metadatos GPS.",
    ],
  },
  {
    icon: BarChart3,
    title: "6. Gráficas con Ejes Explícitos y Exportación PDF / HTML",
    points: [
      "En Bitácora & Fade visualizas 3 gráficas de telemetría con nombres explícitos y unidades en Eje X y Eje Y: Horas por actividad, Días por modo de almacenamiento y Ritmo trimestral de posturas.",
      "Puedes imprimir o guardar como PDF limpio (@media print) o descargar un archivo HTML autónomo con tus métricas, gráficas y fotografías.",
    ],
  },
  {
    icon: Camera,
    title: "7. Evolución Fotográfica y Comparativa Día 1 vs. Reciente",
    points: [
      "Todas las fotos son 100% opcionales. Si subes una foto inicial en la ficha y fotos posteriores en posturas o lavados, la vista de Comparativa enfrenta automáticamente tu Día 1 contra el estado más reciente.",
      "Toca cualquier imagen en la Galería cronológica para abrir el visor en pantalla completa con navegación y descarga.",
    ],
  },
  {
    icon: Store,
    title: "8. Market Comunitario para Mezclilla y Otras Telas",
    points: [
      "Publica piezas con medidas planas, talla real, gramaje, ubicación e historial; filtra por categoría, guarda favoritos con ♥ y responde preguntas directas en la ficha de cada pieza.",
    ],
  },
];

export default function GuidePage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-accent">
            <BookOpen className="h-3.5 w-3.5" />
            Manual de Campo · QCI Labs
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Guía de Uso — Denim Fading Tracker
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Todo lo que necesitás saber para documentar tus prendas de mezclilla y
            otros tipos de telas con precisión técnica.
          </p>
        </div>

        <div className="flex gap-2.5 shrink-0">
          <Link href="/garments" className="btn-outline !py-2 !px-4 !text-xs">
            Ir a Mis Prendas
          </Link>
          <Link href="/report" className="btn-copper !py-2 !px-4 !text-xs">
            Ir a Bitácora &amp; Fade
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {GUIDE_SECTIONS.map((sec) => {
          const Icon = sec.icon;
          return (
            <section
              key={sec.title}
              className="card-surface p-6 space-y-3 selvedge-edge pl-7"
            >
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Icon className="h-4 w-4" />
                </div>
                <h2 className="font-semibold text-base text-foreground">
                  {sec.title}
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5">
                {sec.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
