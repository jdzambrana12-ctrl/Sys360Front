
"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lock, User, ShieldCheck, Globe, Eye, EyeOff, HelpCircle, UserPlus, AlertCircle } from "lucide-react";
import { ToothIcon } from "@/components/ToothIcon";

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

    // Validación de acceso con la contraseña personalizada "Gabino"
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
      {/* Background World Map Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center overflow-hidden">
        <Globe size={800} className="text-primary animate-[spin_120s_linear_infinite]" />
      </div>

      {/* Floating 3D Teeth Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className="absolute animate-float opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 1.5}s`,
              transform: `rotate(${Math.random() * 360}deg) scale(${0.4 + Math.random() * 0.8})`
            }}
          >
            <ToothIcon size={70} className="text-secondary" animate={false} />
          </div>
        ))}
      </div>

      <div className="w-full max-w-md space-y-6 relative z-10">
        <div className="text-center space-y-2 group">
          <div className="inline-flex items-center justify-center p-8 bg-primary/5 rounded-full text-primary shadow-[0_0_60px_rgba(38,198,218,0.2)] mb-2 border border-primary/20 transition-transform group-hover:scale-110 duration-500 overflow-hidden">
            <ToothIcon size={120} />
          </div>
          <h1 className="text-6xl font-headline font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 via-pink-500 to-purple-600 tracking-tighter italic drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Sys360</h1>
          <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] opacity-80">CLÍNICA ODONTOLÓGICA</p>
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

        <Card className="border border-white/10 shadow-3xl bg-slate-950/60 backdrop-blur-3xl rounded-[2rem] overflow-hidden">
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl text-white font-bold">Autenticación</CardTitle>
            <CardDescription className="text-slate-400">
              Ingresa al panel de gestión operativa de Sys360.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-300 font-semibold text-xs uppercase tracking-widest">Usuario</Label>
                <div className="relative group">
                  <User className="absolute left-3 top-3 h-4 w-4 text-slate-500 group-focus-within:text-primary transition-colors" />
                  <input 
                    id="email" 
                    type="text" 
                    placeholder="admin@sys360.com" 
                    className="flex h-12 w-full pl-10 rounded-xl border border-white/5 bg-black/40 px-3 py-2 text-white placeholder:text-slate-700 focus:border-primary/50 transition-all focus-visible:outline-none"
                    value={credentials.email}
                    onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                    required 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-slate-300 font-semibold text-xs uppercase tracking-widest">Contraseña</Label>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500 group-focus-within:text-primary transition-colors" />
                  <input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••"
                    className="flex h-12 w-full pl-10 pr-10 rounded-xl border border-white/5 bg-black/40 px-3 py-2 text-white placeholder:text-slate-700 focus:border-primary/50 transition-all focus-visible:outline-none"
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
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-black font-black h-12 text-lg rounded-xl transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-primary/20" disabled={loading}>
                {loading ? "Verificando..." : "Entrar al Sistema"}
              </Button>
              
              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                <ShieldCheck size={14} className="text-primary" />
                <span>Sys360 Active-Shield Guard</span>
              </div>
            </CardFooter>
          </form>
        </Card>

        {/* Floating Interactive Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
          <button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-primary transition-all group">
            <div className="p-2 rounded-full bg-white/5 group-hover:bg-primary/10">
              <HelpCircle size={14} />
            </div>
            <span>¿Olvidaste tu contraseña?</span>
          </button>
          <button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-secondary transition-all group">
            <div className="p-2 rounded-full bg-white/5 group-hover:bg-secondary/10">
              <UserPlus size={14} />
            </div>
            <span>Cambiar de cuenta</span>
          </button>
        </div>
        
        <div className="text-center pt-4">
          <p className="text-[9px] text-slate-600 font-black uppercase tracking-[0.3em] mb-1">
            SOPORTE TÉCNICO DIRECTO
          </p>
          <p className="text-sm font-black text-primary hover:scale-105 transition-transform cursor-pointer">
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
      `}</style>
    </div>
  );
}
