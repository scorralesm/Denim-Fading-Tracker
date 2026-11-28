"use client";

import { use, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  MapPin,
  Truck,
  MessageSquare,
  Send,
  Calendar,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useMarketListings } from "@/hooks/use-market-listings";
import { useMarketInteractions } from "@/hooks/use-market-interactions";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

export default function MarketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { user } = useAuth();
  const { listings, loading } = useMarketListings();
  const {
    interactions,
    toggleLike,
    hasLiked,
    countLikes,
    createInteraction,
  } = useMarketInteractions();

  const [commentText, setCommentText] = useState("");
  const [sending, setSending] = useState(false);

  const listing = listings.find((l) => l.id === id);
  const uid = user?.id ?? "dev-user-001";

  const comments = interactions.filter(
    (i) => i.listing_id === id && i.tipo === "comment"
  );

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSending(true);
    await createInteraction({
      listing_id: id,
      user_id: uid,
      tipo: "comment",
      contenido: commentText.trim(),
    });
    setCommentText("");
    setSending(false);
  };

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="card-surface h-80 animate-pulse bg-secondary/40" />
      </main>
    );
  }

  if (!listing) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-4">
        <Link
          href="/market"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al Market
        </Link>
        <div className="card-surface p-12 text-center space-y-2">
          <h1 className="font-serif text-2xl font-bold">
            Publicación no encontrada
          </h1>
          <p className="text-sm text-muted-foreground">
            Es posible que haya sido vendida o retirada por el vendedor.
          </p>
        </div>
      </main>
    );
  }

  const liked = hasLiked(listing.id, uid);
  const likes = countLikes(listing.id);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link
        href="/market"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al Market
      </Link>

      <div className="card-surface overflow-hidden">
        <div className="denim-texture p-8 sm:p-10 text-white space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              {listing.marca || "Marca independiente"}
            </span>
            {listing.talla && (
              <span className="rounded-lg bg-black/40 px-3 py-1 font-mono text-sm text-amber-200">
                Talla {listing.talla}
              </span>
            )}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            {listing.modelo || listing.tipo}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
            {listing.ubicacion && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {listing.ubicacion}
              </span>
            )}
            {listing.envio && (
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <Truck className="h-3.5 w-3.5" />
                Envíos disponibles
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              Publicado {formatDate(listing.created_at)}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
            <div>
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                Precio solicitado
              </span>
              <p className="font-serif text-3xl font-bold text-foreground">
                {listing.precio != null
                  ? formatCurrency(listing.precio, listing.moneda)
                  : "Consultar precio"}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void toggleLike(listing.id, uid)}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
                liked
                  ? "bg-selvedge text-white"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              )}
            >
              <Heart className={cn("h-4 w-4", liked && "fill-current")} />
              {liked ? "Guardado en favoritos" : "Me interesa"} ({likes})
            </button>
          </div>

          <div className="space-y-2">
            <h2 className="font-semibold text-base">
              Estado, medidas e historial de la prenda
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {listing.condicion ||
                "Sin notas adicionales especificadas por el vendedor."}
            </p>
          </div>
        </div>
      </div>

      {/* Comments / Q&A */}
      <section className="card-surface p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-primary" />
          <h2 className="font-serif text-xl font-bold">
            Preguntas al vendedor ({comments.length})
          </h2>
        </div>

        <form onSubmit={handleAddComment} className="flex gap-2.5">
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Pregunta por medidas de cintura plana, muslo o inseam…"
            className="input-field flex-1"
          />
          <button
            type="submit"
            disabled={sending || !commentText.trim()}
            className="btn-primary"
          >
            <Send className="h-4 w-4" />
            Enviar
          </button>
        </form>

        {comments.length === 0 ? (
          <p className="text-xs text-muted-foreground">
            Todavía no hay preguntas en esta pieza.
          </p>
        ) : (
          <div className="space-y-3 pt-2">
            {comments.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-border bg-secondary/25 p-3.5 space-y-1"
              >
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    Miembro de la comunidad
                  </span>
                  <span>{formatDate(c.created_at)}</span>
                </div>
                <p className="text-sm">{c.contenido}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
