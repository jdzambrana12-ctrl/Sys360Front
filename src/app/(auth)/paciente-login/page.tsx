
"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lock, User, ShieldCheck, Globe, Eye, EyeOff, AlertCircle, ArrowLeft } from "lucide-react";
import { ToothIcon } from "@/components/ToothIcon";
import Link from "next/link";

export default function PatientLoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [credentials, setCredentials] = useState({ patientId: "", password: "" });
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

    // Mock patient login logic
    setTimeout(() => {
      if (credentials.password === "paciente" || credentials.password === "123456") {
        // Redirigir a una vista de paciente (por ahora al dashboard general)
        router.push("/dashboard");
      } else {
        setError("ID de paciente o contraseña incorrecta.");
        setLoading(false);
      }
    }, 1200);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Animated Gradient - Azul/Cian */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-primary/20" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-blue-600/20" />
      </div>

      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
        <Globe size={1000} className="text-primary animate-[spin_300s_linear_infinite]" />
      </div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-5 bg-white/5 rounded-3xl shadow-2xl border border-white/10 backdrop-blur-sm">
            <ToothIcon size={100} />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400 tracking-tighter uppercase">
              Portal Paciente
            </h1>
            <p className="text-primary font-bold tracking-[0.4em] uppercase text-[9px]">Sys360 OdontoGestor</p>
          </div>
        </div>

        {error && (
          <Alert variant="destructive" className="bg-red-950/40 border-red-500/50 text-red-200 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="font-bold">Error de Acceso</AlertTitle>
            <AlertDescription className="text-xs">
              {error}
            </AlertDescription>
          </Alert>
        )}

        <Card className="border border-white/10 shadow-2xl bg-slate-900/60 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden border-t-4 border-t-primary">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Bienvenido de Nuevo</CardTitle>
            <CardDescription className="text-slate-400 font-medium italic">
              Acceda a sus citas y resultados clínicos.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">ID de Paciente / Correo</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="P-12345" 
                    className="flex h-12 w-full pl-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium placeholder:text-slate-700 focus:border-primary/50 transition-all outline-none"
                    value={credentials.patientId}
                    onChange={(e) => setCredentials({...credentials, patientId: e.target.value})}
                    required 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Contraseña Personal</Label>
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
                {loading ? "Verificando..." : "Entrar al Portal"}
              </Button>
              
              <Link href="/login" className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest hover:text-white transition-colors">
                <ArrowLeft size={14} />
                <span>Acceso para Personal Clínico</span>
              </Link>
            </CardFooter>
          </form>
        </Card>

        <div className="text-center">
          <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">
            ¿No tiene un ID de paciente? Contacte a recepción: <span className="text-primary">+505 78189040</span>
          </p>
        </div>
      </div>
    </div>
  );
}
