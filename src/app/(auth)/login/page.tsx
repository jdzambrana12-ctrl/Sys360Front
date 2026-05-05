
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
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dynamic Background Gradient Logic - Azul, Morado, Naranja, Rojo */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-blue-600 rounded-full blur-[200px] animate-color-cycle" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-purple-600 rounded-full blur-[200px] animate-color-cycle-reverse" />
        <div className="absolute top-[20%] right-[10%] w-[50%] h-[50%] bg-orange-600 rounded-full blur-[180px] animate-pulse opacity-30" />
      </div>

      <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center overflow-hidden">
        <Globe size={800} className="text-pink-500 animate-[spin_120s_linear_infinite]" />
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className="absolute animate-float opacity-30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 1.5}s`,
              transform: `rotate(${Math.random() * 360}deg) scale(${0.4 + Math.random() * 0.8})`
            }}
          >
            <ToothIcon size={70} animate={false} />
          </div>
        ))}
      </div>

      <div className="w-full max-w-md space-y-6 relative z-10">
        <div className="text-center space-y-2 group">
          <div className="inline-flex items-center justify-center p-8 bg-white/5 rounded-full shadow-[0_0_60px_rgba(236,72,153,0.2)] mb-2 border border-white/10 transition-transform group-hover:scale-110 duration-500 overflow-hidden">
            <ToothIcon size={120} />
          </div>
          <h1 className="text-6xl font-headline font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 via-pink-500 to-purple-600 tracking-tighter italic drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Sys360</h1>
          <p className="text-green-500 font-black tracking-[0.4em] uppercase text-[10px] opacity-80">CLÍNICA ODONTOLÓGICA</p>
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

        <Card className="border border-green-500/20 shadow-3xl bg-black/60 backdrop-blur-3xl rounded-[2rem] overflow-hidden border-t-4 border-t-green-500">
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl text-white font-black uppercase">Autenticación</CardTitle>
            <CardDescription className="text-slate-400 font-bold italic">
              Ingresa al panel de gestión operativa de Sys360.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-green-400 font-black text-[10px] uppercase tracking-widest ml-1">Usuario</Label>
                <div className="relative group">
                  <User className="absolute left-3 top-3.5 h-4 w-4 text-green-700 group-focus-within:text-green-400 transition-colors" />
                  <input 
                    id="email" 
                    type="text" 
                    placeholder="admin@sys360.com" 
                    className="flex h-12 w-full pl-10 rounded-xl border border-green-500/10 bg-black/40 px-3 py-2 text-white font-bold placeholder:text-slate-700 focus:border-green-500/50 transition-all focus-visible:outline-none"
                    value={credentials.email}
                    onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                    required 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-green-400 font-black text-[10px] uppercase tracking-widest ml-1">Contraseña</Label>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-green-700 group-focus-within:text-green-400 transition-colors" />
                  <input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••"
                    className="flex h-12 w-full pl-10 pr-10 rounded-xl border border-green-500/10 bg-black/40 px-3 py-2 text-white font-bold placeholder:text-slate-700 focus:border-green-500/50 transition-all focus-visible:outline-none"
                    value={credentials.password}
                    onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                    required 
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-green-700 hover:text-green-400 transition-colors focus:outline-none"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button type="submit" className="w-full bg-green-500 hover:bg-green-400 text-black font-black h-12 text-lg rounded-xl transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-green-500/20" disabled={loading}>
                {loading ? "Verificando..." : "Entrar al Sistema"}
              </Button>
              
              <div className="flex items-center justify-center gap-2 text-[10px] text-green-600 font-black uppercase tracking-widest">
                <ShieldCheck size={14} className="text-green-500" />
                <span>Sys360 Security Shield</span>
              </div>
            </CardFooter>
          </form>
        </Card>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
          <button className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-500 hover:text-red-400 transition-all group">
            <div className="p-2 rounded-full bg-white/5 group-hover:bg-red-500/10">
              <HelpCircle size={14} />
            </div>
            <span>Olvidé mi clave</span>
          </button>
          <Link href="/register" className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-500 hover:text-pink-400 transition-all group">
            <div className="p-2 rounded-full bg-white/5 group-hover:bg-pink-500/10">
              <UserPlus size={14} />
            </div>
            <span>Crear cuenta</span>
          </Link>
        </div>
        
        <div className="text-center pt-4">
          <p className="text-[9px] text-slate-600 font-black uppercase tracking-[0.3em] mb-1">
            SOPORTE TÉCNICO DIRECTO
          </p>
          <p className="text-sm font-black text-green-500 hover:scale-105 transition-transform cursor-pointer">
            +505 78189040
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-35px) rotate(15deg); }
        }
        .animate-float {
          animation: float 14s ease-in-out infinite;
        }

        @keyframes colorCycle {
          0%, 100% { background-color: #2563eb; } /* Azul */
          25% { background-color: #9333ea; }    /* Morado */
          50% { background-color: #ea580c; }    /* Naranja */
          75% { background-color: #dc2626; }    /* Rojo */
        }
        
        @keyframes colorCycleReverse {
          0%, 100% { background-color: #9333ea; } /* Morado */
          25% { background-color: #2563eb; }    /* Azul */
          50% { background-color: #dc2626; }    /* Rojo */
          75% { background-color: #ea580c; }    /* Naranja */
        }

        .animate-color-cycle {
          animation: colorCycle 20s ease-in-out infinite;
        }

        .animate-color-cycle-reverse {
          animation: colorCycleReverse 20s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
