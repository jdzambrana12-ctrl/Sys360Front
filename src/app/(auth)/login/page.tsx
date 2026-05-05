
"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Lock, User, ShieldCheck, AlertCircle, Globe, Eye, EyeOff } from "lucide-react";
import { ToothIcon } from "@/components/ToothIcon";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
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
      if (credentials.email === "admin@sys360.com" && credentials.password === "123456") {
        router.push("/dashboard");
      } else {
        setError("Usuario o contraseña incorrectos. Por favor, verifica tus datos.");
        setLoading(false);
      }
    }, 1200);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background World Map Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center overflow-hidden">
        <Globe size={800} className="text-primary animate-[spin_60s_linear_infinite]" />
      </div>

      {/* Floating 3D Teeth Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div 
            key={i}
            className="absolute animate-float opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 1.5}s`,
              transform: `rotate(${Math.random() * 360}deg) scale(${0.5 + Math.random()})`
            }}
          >
            <ToothIcon size={60} className="text-secondary" />
          </div>
        ))}
      </div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center space-y-2 group">
          <div className="inline-flex items-center justify-center p-6 bg-primary/5 rounded-full text-primary shadow-[0_0_50px_rgba(38,198,218,0.2)] mb-4 border border-primary/20 transition-transform group-hover:scale-110 duration-500">
            <ToothIcon size={80} />
          </div>
          <h1 className="text-6xl font-headline font-black text-white tracking-tighter italic drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Sys360</h1>
          <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] opacity-80">Ecosistema Dental Inteligente</p>
        </div>

        <Card className="border border-white/10 shadow-3xl bg-slate-950/60 backdrop-blur-3xl">
          <CardHeader>
            <CardTitle className="text-2xl text-white font-bold">Bienvenido</CardTitle>
            <CardDescription className="text-slate-400">
              Ingresa tus credenciales para acceder al panel.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              {error && (
                <Alert variant="destructive" className="bg-red-500/10 border-red-500/20 text-red-400 animate-in fade-in slide-in-from-top-2 duration-300">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error de Acceso</AlertTitle>
                  <AlertDescription>
                    {error}
                  </AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-300 font-semibold">Usuario o Email</Label>
                <div className="relative group">
                  <User className="absolute left-3 top-3 h-4 w-4 text-slate-500 group-focus-within:text-primary transition-colors" />
                  <Input 
                    id="email" 
                    type="text" 
                    placeholder="admin@sys360.com" 
                    className="pl-10 h-12 bg-black/40 border-white/5 text-white placeholder:text-slate-700 focus:border-primary/50 transition-all rounded-xl"
                    value={credentials.email}
                    onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                    required 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-slate-300 font-semibold">Contraseña</Label>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500 group-focus-within:text-primary transition-colors" />
                  <Input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••"
                    className="pl-10 pr-10 h-12 bg-black/40 border-white/5 text-white focus:border-primary/50 transition-all rounded-xl"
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
            <CardFooter className="flex flex-col space-y-6">
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-black font-black h-12 text-lg rounded-xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20" disabled={loading}>
                {loading ? "Validando..." : "Entrar al Sistema"}
              </Button>
              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                <ShieldCheck size={14} className="text-primary" />
                <span>Encriptación Sys360 Active-Shield</span>
              </div>
            </CardFooter>
          </form>
        </Card>
        
        <div className="text-center">
          <p className="text-xs text-slate-600 font-bold uppercase tracking-widest">
            SOPORTE TÉCNICO DIRECTO
          </p>
          <p className="text-sm font-black text-primary hover:scale-110 transition-transform cursor-pointer">
            +505 78189040
          </p>
        </div>
      </div>
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
