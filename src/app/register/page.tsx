"use client";

import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <div className="flex min-h-screen flex-col items-center justify-center p-4">
        <div className="max-w-md w-full space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold">Denim SA</h1>
            <p className="text-muted-foreground">
              Crea tu cuenta para comenzar a registrar tus prendas.
            </p>
          </div>

          <div className="card rounded-xl border border-input p-6">
            <RegisterForm />
          </div>

          <p className="text-center text-xs text-muted-foreground">
            QCI Labs S.A. — Seguridad de nivel enterprise. Tus datos son tuyos.
          </p>
        </div>
      </div>
    </>
  );
}
