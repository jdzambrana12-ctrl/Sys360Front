
"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Lock, User, ShieldCheck } from "lucide-react";
import { ToothIcon } from "@/components/ToothIcon";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-6 bg-primary/10 rounded-full text-secondary shadow-[0_0_30px_rgba(38,198,218,0.3)] mb-4 border border-secondary/20">
            <ToothIcon size={80} />
          </div>
          <h1 className="text-4xl font-headline font-bold text-white tracking-tight">Sys360</h1>
          <p className="text-secondary font-medium tracking-widest uppercase text-xs">CLÍNICA ODONTOLÓGICA</p>
        </div>

        <Card className="border border-white/10 shadow-2xl bg-slate-900/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-xl text-white">Iniciar Sesión</CardTitle>
            <CardDescription className="text-slate-400">
              Ingresa al ecosistema digital de gestión dental.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-300">Usuario o Email</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                  <Input id="email" type="text" placeholder="admin@sys360.com" className="pl-10 bg-slate-800/50 border-white/10 text-white placeholder:text-slate-600" required />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-slate-300">Contraseña</Label>
                  <button type="button" className="text-xs text-secondary font-semibold hover:underline">
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                  <Input id="password" type="password" className="pl-10 bg-slate-800/50 border-white/10 text-white" required />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold h-11" disabled={loading}>
                {loading ? "Autenticando..." : "Ingresar al Panel"}
              </Button>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck size={14} className="text-secondary" />
                <span>Acceso seguro encriptado Sys360</span>
              </div>
            </CardFooter>
          </form>
        </Card>
        
        <p className="text-center text-sm text-slate-500">
          Contacto Soporte: <span className="font-semibold text-secondary">+505 78189040</span>
        </p>
      </div>
    </div>
  );
}
