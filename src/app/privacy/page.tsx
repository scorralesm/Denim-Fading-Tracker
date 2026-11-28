import { ShieldCheck, Lock, EyeOff, Trash2 } from "lucide-react";

const PILLARS = [
  {
    icon: Lock,
    title: "Aislamiento estricto por usuario (RLS)",
    body: "Todas las tablas de prendas, posturas, lavados y lapsos de almacenamiento aplican políticas Row-Level Security en PostgreSQL vinculadas a tu identificador único.",
  },
  {
    icon: EyeOff,
    title: "Fotografías privadas con URLs temporales",
    body: "Las fotos de evolución de tus prendas nunca se almacenan en buckets públicos; solo se sirven mediante URLs firmadas de corta duración.",
  },
  {
    icon: ShieldCheck,
    title: "Pagos delegados a tiendas oficiales",
    body: "El desbloqueo Pro Lifetime se procesa exclusivamente mediante Google Play Billing y Apple StoreKit. QCI S.A. nunca almacena números de tarjeta.",
  },
  {
    icon: Trash2,
    title: "Derecho de acceso y eliminación total",
    body: "Puedes archivar o eliminar cualquier prenda, registro o cuenta de forma permanente junto con sus eventos asociados en cascada.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Transparencia &amp; Seguridad
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Política de Privacidad y Protección de Datos
          </h1>
          <p className="text-sm text-muted-foreground">
            Titular responsable: <strong>QCI S.A.</strong> (Sociedad Anónima constituida en Costa Rica bajo la Ley N° 3284).
          </p>
        </div>
        <div className="rounded-xl bg-white px-4 py-2.5 border border-border shadow-xs self-start">
          <img
            src="/images/qci-logo.jpeg"
            alt="QCI S.A."
            className="h-9 w-auto object-contain"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="card-surface p-6 space-y-2.5 selvedge-edge pl-7">
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Icon className="h-4 w-4" />
              </div>
              <h2 className="font-semibold text-base">{item.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.body}
              </p>
            </div>
          );
        })}
      </div>

      <div className="card-surface p-6 space-y-3 text-sm text-muted-foreground leading-relaxed">
        <h3 className="font-semibold text-foreground text-base">
          Datos recopilados y finalidad
        </h3>
        <p>
          Denim SA almacena únicamente tu correo de autenticación, estado de plan
          (Free o Pro), fichas técnicas de tus prendas, eventos de postura/cuidado
          y las publicaciones que decidas compartir voluntariamente en el Market
          comunitario. No vendemos datos a terceros ni incluimos rastreadores
          publicitarios.
        </p>
      </div>
    </main>
  );
}
