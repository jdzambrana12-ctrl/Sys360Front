
"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lock, User, ShieldCheck, Globe, Eye, EyeOff, HelpCircle, UserPlus, AlertCircle } from "lucide-react";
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

    setTimeout(() => {
      if (credentials.password === "Gabino") {
        router.push("/dashboard");
      } else {
        setError("La contraseña ingresada es incorrecta. Por favor, verifique sus datos.");
        setLoading(false);
      }
    }, 800);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Animation - Dynamic Colors */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-color-cycle" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-color-cycle-reverse" />
      </div>

      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center overflow-hidden">
        <Globe size={1000} className="text-primary animate-[spin_240s_linear_infinite]" />
      </div>

      <div className="w-full max-w-md space-y-6 relative z-10">
        <div className="text-center space-y-3 group">
          <div className="inline-flex items-center justify-center p-6 bg-white/5 rounded-full shadow-[0_0_50px_rgba(0,180,216,0.1)] mb-2 border border-white/10 transition-transform group-hover:scale-105 duration-500">
            <ToothIcon size={100} />
          </div>
          <div className="space-y-1">
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 via-pink-500 to-purple-600 tracking-tighter italic">
              Sys360
            </h1>
            <p className="text-slate-400 font-bold tracking-[0.3em] uppercase text-[10px]">CLÍNICA ODONTOLÓGICA</p>
          </div>
        </div>

        {error && (
          <Alert variant="destructive" className="bg-red-950/40 border-red-500/50 text-red-200 animate-in fade-in slide-in-from-top-2 duration-300">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="font-bold">Error de Acceso</AlertTitle>
            <AlertDescription className="text-xs">
              {error}
            </AlertDescription>
          </Alert>
        )}

        <Card className="border border-white/10 shadow-2xl bg-slate-900/60 backdrop-blur-3xl rounded-[2rem] overflow-hidden border-t-4 border-t-primary">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Iniciar Sesión</CardTitle>
            <CardDescription className="text-slate-400 font-medium italic">
              Acceso al panel de gestión operativa.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Usuario</Label>
                <div className="relative group">
                  <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-500 group-focus-within:text-primary transition-colors" />
                  <input 
                    id="email" 
                    type="text" 
                    placeholder="admin@sys360.com" 
                    className="flex h-12 w-full pl-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium placeholder:text-slate-700 focus:border-primary/50 transition-all focus-visible:outline-none"
                    value={credentials.email}
                    onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                    required 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Contraseña</Label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-slate-500 group-focus-within:text-primary transition-colors" />
                  <input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••"
                    className="flex h-12 w-full pl-10 pr-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium placeholder:text-slate-700 focus:border-primary/50 transition-all focus-visible:outline-none"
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
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-12 text-lg rounded-xl transition-all shadow-lg shadow-primary/10" disabled={loading}>
                {loading ? "Verificando..." : "Entrar al Sistema"}
              </Button>
              
              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                <ShieldCheck size={14} className="text-primary" />
                <span>Sys360 Secure Access</span>
              </div>
            </CardFooter>
          </form>
        </Card>

        <div className="flex items-center justify-between gap-4 px-2">
          <button className="text-[10px] font-bold uppercase text-slate-500 hover:text-white transition-all">
            Olvidé mi clave
          </button>
          <Link href="/register" className="flex items-center gap-2 text-[10px] font-bold uppercase text-slate-500 hover:text-primary transition-all group">
            <UserPlus size={14} />
            <span>Crear cuenta</span>
          </Link>
        </div>
      </div>

      <style jsx global>{`
        @keyframes colorCycle {
          0%, 100% { background-color: #1e3a8a; } /* Azul */
          25% { background-color: #581c87; }    /* Morado */
          50% { background-color: #7c2d12; }    /* Naranja/Rojo */
          75% { background-color: #831843; }    /* Rosado/Rojo */
        }
        
        @keyframes colorCycleReverse {
          0%, 100% { background-color: #581c87; } /* Morado */
          25% { background-color: #1e3a8a; }    /* Azul */
          50% { background-color: #831843; }    /* Rosado */
          75% { background-color: #7c2d12; }    /* Naranja */
        }

        .animate-color-cycle {
          animation: colorCycle 30s ease-in-out infinite;
        }

        .animate-color-cycle-reverse {
          animation: colorCycleReverse 30s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
