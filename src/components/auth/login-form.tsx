"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { signIn, isDevMode } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const { error: err } = await signIn(email, password);
    setSubmitting(false);
    if (err) {
      setError(err.message);
      return;
    }
    router.push("/garments");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1">
        <h2 className="font-serif text-2xl font-bold">Iniciar sesión</h2>
        <p className="text-xs text-muted-foreground">
          Accede a tu colección de prendas y bitácoras de desgaste.
        </p>
      </div>

      {isDevMode && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800">
          <strong>Modo Local Activo:</strong> Puedes ingresar con cualquier correo
          y contraseña para probar el flujo completo sin configurar <code>.env</code>.
        </div>
      )}

      <div className="space-y-1.5">
        <label className="block text-sm font-medium">Correo electrónico</label>
        <div className="relative">
          <Mail className="h-4 w-4 text-muted-foreground absolute left-3.5 top-3" />
          <input
            type="email"
            required
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium">Contraseña</label>
        <div className="relative">
          <Lock className="h-4 w-4 text-muted-foreground absolute left-3.5 top-3" />
          <input
            type="password"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>

      {error && (
        <p className="rounded-lg bg-destructive/10 border border-destructive/20 px-3 py-2 text-xs text-destructive">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full"
      >
        {submitting ? "Ingresando…" : "Ingresar a mi armario"}
        <ArrowRight className="h-4 w-4" />
      </button>

      <p className="text-sm text-center text-muted-foreground">
        ¿Aún no tienes cuenta?{" "}
        <Link href="/register" className="font-semibold text-primary hover:underline">
          Regístrate gratis
        </Link>
      </p>
    </form>
  );
}
