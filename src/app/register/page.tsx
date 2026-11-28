"use client";

import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <main className="flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-6">
        <div className="flex justify-center">
          <div className="rounded-xl bg-white px-4 py-2 border border-border shadow-xs">
            <img
              src="/images/qci-logo.jpeg"
              alt="QCI S.A."
              className="h-9 w-auto object-contain"
            />
          </div>
        </div>
        <div className="card-surface p-6 sm:p-8 selvedge-edge pl-7">
          <RegisterForm />
        </div>
        <p className="text-center text-xs text-muted-foreground">
          QCI S.A. — Tus registros de prendas son privados y te pertenecen.
        </p>
      </div>
    </main>
  );
}
