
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
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glows (Celeste, Verde, Amarillo) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-sky-500 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-green-500 rounded-full blur-[150px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-yellow-400 rounded-full blur-[120px]" />
      </div>

      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
        <Globe size={900} className="text-sky-400 animate-[spin_180s_linear_infinite]" />
      </div>

      <div className="w-full max-w-lg space-y-6 relative z-10">
        <div className="text-center group">
          <div className="inline-flex p-6 bg-sky-500/10 rounded-full border border-sky-500/20 mb-4 transition-transform group-hover:scale-110">
            <ToothIcon size={80} className="text-sky-400" />
          </div>
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-green-400 to-sky-500 tracking-tighter">Únete a Sys360</h1>
          <p className="text-sky-400 font-black tracking-widest uppercase text-[10px] mt-2">Crea tu Identidad Operativa</p>
        </div>

        <Card className="border border-sky-500/20 bg-black/60 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden border-t-4 border-t-green-500 shadow-3xl">
          {!successId ? (
            <>
              <CardHeader>
                <CardTitle className="text-2xl text-white font-black uppercase">Nueva Cuenta</CardTitle>
                <CardDescription className="text-slate-400 font-bold italic">Completa tus datos para acceder al ecosistema.</CardDescription>
              </CardHeader>
              <form onSubmit={handleRegister}>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-yellow-400 tracking-widest">Nombre Completo</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 h-4 w-4 text-sky-600" />
                        <input className="flex h-12 w-full pl-10 rounded-xl border border-sky-500/10 bg-black/40 text-white font-bold focus:border-green-500 transition-all outline-none" placeholder="Ej. Juan Pérez" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-yellow-400 tracking-widest">Correo Electrónico</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3.5 h-4 w-4 text-sky-600" />
                        <input className="flex h-12 w-full pl-10 rounded-xl border border-sky-500/10 bg-black/40 text-white font-bold focus:border-green-500 transition-all outline-none" type="email" placeholder="admin@clinica.com" required />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-yellow-400 tracking-widest">Contraseña de Seguridad</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 h-4 w-4 text-sky-600" />
                      <input className="flex h-12 w-full pl-10 rounded-xl border border-sky-500/10 bg-black/40 text-white font-bold focus:border-green-500 transition-all outline-none" type="password" placeholder="••••••••" required />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4 pt-4">
                  <Button type="submit" className="w-full bg-gradient-to-r from-sky-500 via-green-500 to-yellow-500 hover:scale-105 text-black font-black h-14 rounded-2xl shadow-2xl transition-all" disabled={loading}>
                    {loading ? "Sincronizando..." : "Crear Acceso Maestro"}
                  </Button>
                  <Link href="/login" className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-500 hover:text-sky-400 transition-all">
                    <ArrowLeft size={14} />
                    <span>Ya tengo una cuenta</span>
                  </Link>
                </CardFooter>
              </form>
            </>
          ) : (
            <div className="p-8 text-center space-y-6">
              <div className="mx-auto h-20 w-20 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30">
                <CheckCircle2 className="h-10 w-10 text-green-400" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-white uppercase tracking-tight">Registro Completado</h3>
                <p className="text-xs text-slate-400 italic">Guarde su ID de autorización institucional para su primer ingreso.</p>
              </div>
              <div className="p-8 bg-black/40 border border-green-500/20 rounded-3xl">
                <p className="text-[10px] font-black text-green-400 uppercase tracking-[0.4em] mb-3">SU ID DE CLÍNICA</p>
                <p className="text-4xl font-black text-white tracking-widest font-mono">{successId}</p>
              </div>
              <div className="pt-4">
                <Link href="/login">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-12 rounded-xl">
                    Ir al Inicio de Sesión
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
