"use client";

import { useState } from "react";
import { Link } from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { signIn, loading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const { error: err } = await signIn(email, password);
    if (err) setError(err.message);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold">Iniciar sesión</h2>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Correo electrónico</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Contraseña</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className={cn(
          "w-full py-2 rounded-lg font-medium disabled:opacity-50",
          loading
            ? "bg-muted"
            : "bg-primary text-primary-foreground"
        )}
      >
        {loading ? "Ingresando..." : "Ingresar"}
      </button>

      <p className="text-sm text-center">
        ¿No tienes cuenta?{" "}
        <Link href="/register" className="font-medium text-primary">
          Regístrate
        </Link>
      </p>
    </form>
  );
}
