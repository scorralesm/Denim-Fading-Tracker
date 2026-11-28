"use client";

import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <div className="flex min-h-screen flex-col items-center justify-center p-4">
        <div className="max-w-md w-full space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold">Denim SA</h1>
            <p className="text-muted-foreground">
              Seguimiento de prendas y market para puristas del raw denim.
            </p>
          </div>

          <div className="card rounded-xl border border-input p-6">
            <LoginForm />
          </div>

          <p className="text-center text-xs text-muted-foreground">
            QCI Labs S.A. — Seguridad de nivel enterprise. Tus datos son tuyos.
          </p>
        </div>
      </div>
    </>
  );
}
