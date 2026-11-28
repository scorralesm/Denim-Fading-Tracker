"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, UserPlus } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export function RegisterForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { signUp, isDevMode } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setSubmitting(true);
    const { error: err } = await signUp(email, password);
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
        <h2 className="font-serif text-2xl font-bold">Crear cuenta</h2>
        <p className="text-xs text-muted-foreground">
          Comienza a documentar tus prendas desde el primer día de uso.
        </p>
      </div>

      {isDevMode && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800">
          <strong>Modo Local Activo:</strong> Tu sesión quedará iniciada en este
          navegador con datos persistidos en <code>localStorage</code>.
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
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium">Confirmar contraseña</label>
        <div className="relative">
          <Lock className="h-4 w-4 text-muted-foreground absolute left-3.5 top-3" />
          <input
            type="password"
            required
            placeholder="Repite tu contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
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
        className="btn-copper w-full"
      >
        <UserPlus className="h-4 w-4" />
        {submitting ? "Creando cuenta…" : "Crear mi cuenta"}
      </button>

      <p className="text-sm text-center text-muted-foreground">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}
