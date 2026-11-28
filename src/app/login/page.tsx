"use client";

import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-6">
        <div className="flex justify-center">
          <div className="rounded-xl bg-white px-4 py-2 border border-border shadow-xs">
            <img
              src="/images/qci-logo.jpeg"
              alt="QCI Labs"
              className="h-9 w-auto object-contain"
            />
          </div>
        </div>
        <div className="card-surface p-6 sm:p-8 selvedge-edge pl-7">
          <LoginForm />
        </div>
        <p className="text-center text-xs text-muted-foreground">
          QCI Labs — Seguridad Row-Level Security y fotos privadas firmadas.
        </p>
      </div>
    </main>
  );
}
