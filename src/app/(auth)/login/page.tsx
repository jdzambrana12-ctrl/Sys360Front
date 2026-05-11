
"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lock, User, ShieldCheck, Globe, Eye, EyeOff, AlertCircle, UserPlus, ArrowRight } from "lucide-react";
import { ToothIcon } from "@/components/ToothIcon";
import Link from "next/link";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [credentials, setCredentials] = useState({ email: "admin@sys360.com", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Mock login logic
    setTimeout(() => {
      if (credentials.password === "Gabino" || credentials.password === "admin") {
        router.push("/dashboard");
      } else {
        setError("Acceso denegado. Por favor, verifique sus credenciales institucionales.");
        setLoading(false);
      }
    }, 1200);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Animated Gradient */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-primary/20" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-blue-900/20" />
      </div>

      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
        <Globe size={1000} className="text-primary animate-[spin_240s_linear_infinite]" />
      </div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-6 bg-white/5 rounded-3xl shadow-2xl border border-white/10 backdrop-blur-sm transition-transform hover:scale-105 duration-500">
            <ToothIcon size={140} />
          </div>
          <div className="space-y-1">
            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-primary tracking-tighter uppercase">
              Sys360
            </h1>
            <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px]">CLÍNICA ODONTOLÓGICA</p>
          </div>
        </div>

        {error && (
          <Alert variant="destructive" className="bg-red-950/40 border-red-500/50 text-red-200 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="font-bold">Error de Autenticación</AlertTitle>
            <AlertDescription className="text-xs">
              {error}
            </AlertDescription>
          </Alert>
        )}

        <Card className="border border-white/10 shadow-2xl bg-slate-900/60 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden border-t-4 border-t-primary">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Acceso Institucional</CardTitle>
            <CardDescription className="text-slate-400 font-medium italic">
              Ingrese al ecosistema de gestión Sys360.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Identificador de Usuario</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="admin@sys360.com" 
                    className="flex h-12 w-full pl-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium placeholder:text-slate-700 focus:border-primary/50 transition-all outline-none"
                    value={credentials.email}
                    onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                    required 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Clave de Seguridad</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••"
                    className="flex h-12 w-full pl-10 pr-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium placeholder:text-slate-700 focus:border-primary/50 transition-all outline-none"
                    value={credentials.password}
                    onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                    required 
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-500 hover:text-primary transition-colors focus:outline-none"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-12 text-lg rounded-xl shadow-lg transition-all" disabled={loading}>
                {loading ? "Sincronizando..." : "Ingresar al Sistema"}
              </Button>
              
              <Link href="/paciente-login" className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest hover:text-primary transition-colors group">
                <span>¿Es usted paciente? Acceda aquí</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </CardFooter>
          </form>
        </Card>

        <div className="flex items-center justify-between gap-4 px-2">
          <button className="text-[10px] font-bold uppercase text-slate-500 hover:text-white transition-all">
            Recuperar Clave
          </button>
          <Link href="/register" className="flex items-center gap-2 text-[10px] font-bold uppercase text-slate-500 hover:text-primary transition-all">
            <UserPlus size={14} />
            <span>Crear Nueva Cuenta</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
