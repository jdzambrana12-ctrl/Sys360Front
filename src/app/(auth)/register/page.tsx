"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { User, Mail, Lock, ShieldCheck, ArrowLeft, UserPlus, Globe, CheckCircle2 } from "lucide-react";
import { ToothIcon } from "@/components/ToothIcon";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setMounted(true);
  }, []);

  const generateClinicalId = () => {
    return 'CLIN-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const newId = generateClinicalId();
      setSuccessId(newId);
      setLoading(false);
      toast({
        title: "Cuenta Creada",
        description: "Su acceso a Sys360 ha sido configurado con éxito.",
      });
    }, 1500);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Colores Sys360: Morado, Rosado, Amarillo */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary rounded-full blur-[150px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-accent rounded-full blur-[120px]" />
      </div>

      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
        <Globe size={900} className="text-primary animate-[spin_180s_linear_infinite]" />
      </div>

      <div className="w-full max-w-lg space-y-6 relative z-10">
        <div className="text-center group">
          <div className="inline-flex p-6 bg-primary/10 rounded-full border border-primary/20 mb-4 transition-transform group-hover:scale-110">
            <ToothIcon size={80} />
          </div>
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent via-secondary to-primary tracking-tighter">Únete a Sys360</h1>
          <p className="text-primary font-black tracking-widest uppercase text-[10px] mt-2">Crea tu Identidad Operativa</p>
        </div>

        <Card className="border border-white/10 bg-slate-950/60 backdrop-blur-3xl rounded-[3rem] overflow-hidden border-t-4 border-t-accent shadow-3xl">
          {!successId ? (
            <>
              <CardHeader>
                <CardTitle className="text-2xl text-white font-black uppercase">Nueva Cuenta</CardTitle>
                <CardDescription className="text-slate-400 font-bold italic">Acceda al ecosistema Sys360.</CardDescription>
              </CardHeader>
              <form onSubmit={handleRegister}>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-accent tracking-widest">Nombre Completo</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                        <input className="flex h-12 w-full pl-10 rounded-2xl border border-white/10 bg-black/40 text-white font-bold focus:border-accent transition-all outline-none" placeholder="Juan Pérez" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-accent tracking-widest">Correo Electrónico</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                        <input className="flex h-12 w-full pl-10 rounded-2xl border border-white/10 bg-black/40 text-white font-bold focus:border-accent transition-all outline-none" type="email" placeholder="admin@sys360.com" required />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-accent tracking-widest">Contraseña de Seguridad</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <input className="flex h-12 w-full pl-10 rounded-2xl border border-white/10 bg-black/40 text-white font-bold focus:border-accent transition-all outline-none" type="password" placeholder="••••••••" required />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4 pt-4">
                  <Button type="submit" className="w-full bg-gradient-to-r from-primary via-secondary to-accent hover:scale-105 text-white font-black h-14 rounded-2xl shadow-2xl transition-all" disabled={loading}>
                    {loading ? "Sincronizando..." : "Crear Acceso Maestro"}
                  </Button>
                  <Link href="/login" className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-500 hover:text-primary transition-all">
                    <ArrowLeft size={14} />
                    <span>Ya tengo una cuenta</span>
                  </Link>
                </CardFooter>
              </form>
            </>
          ) : (
            <div className="p-8 text-center space-y-6">
              <CheckCircle2 size={64} className="mx-auto text-accent" />
              <div className="p-8 bg-black/40 border-2 border-accent/20 rounded-[2.5rem]">
                <p className="text-[10px] font-black text-accent uppercase tracking-[0.4em] mb-3">ID DE CLÍNICA</p>
                <p className="text-4xl font-black text-white tracking-widest font-mono">{successId}</p>
              </div>
              <Link href="/login">
                <Button className="w-full bg-primary font-black h-14 rounded-2xl">Ir al Inicio de Sesión</Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}