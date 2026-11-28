import Link from "next/link";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center justify-center p-4">
        <div className="max-w-2xl text-center space-y-6">
          <h1 className="text-4xl font-bold tracking-tight">Denim SA</h1>
          <p className="text-lg text-muted-foreground">
            Sistema online de seguimiento de prendas para puristas del raw denim.
            Jackets, camisas de mezclilla y market/comunidad. Autenticación y
            seguridad de nivel enterprise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login" className="btn-primary">
              Iniciar sesión
            </Link>
            <Link href="/register" className="btn-outline">
              Crear cuenta
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
