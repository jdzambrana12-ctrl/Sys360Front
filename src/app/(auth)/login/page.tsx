
"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Lock, User, ShieldCheck, AlertCircle } from "lucide-react";
import { ToothIcon } from "@/components/ToothIcon";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Simulación de validación
    // Para este prototipo, el usuario es admin@sys360.com y la contraseña es 123456
    setTimeout(() => {
      if (credentials.email === "admin@sys360.com" && credentials.password === "123456") {
        router.push("/dashboard");
      } else {
        setError("Usuario o contraseña incorrectos. Por favor, verifica tus datos.");
        setLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px]" />

      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center space-y-2 group">
          <div className="inline-flex items-center justify-center p-6 bg-primary/5 rounded-full text-primary shadow-[0_0_50px_rgba(38,198,218,0.2)] mb-4 border border-primary/20 transition-transform group-hover:scale-110 duration-500">
            <ToothIcon size={80} />
          </div>
          <h1 className="text-5xl font-headline font-black text-white tracking-tighter italic">Sys360</h1>
          <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] opacity-80">Ecosistema Dental Inteligente</p>
        </div>

        <Card className="border border-white/10 shadow-3xl bg-slate-900/40 backdrop-blur-2xl">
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
                    className="pl-10 h-12 bg-black/40 border-white/5 text-white placeholder:text-slate-700 focus:border-primary/50 transition-all"
                    value={credentials.email}
                    onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                    required 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-slate-300 font-semibold">Contraseña</Label>
                  <button type="button" className="text-xs text-primary font-bold hover:underline opacity-70 hover:opacity-100">
                    ¿Olvidaste tu clave?
                  </button>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500 group-focus-within:text-primary transition-colors" />
                  <Input 
                    id="password" 
                    type="password" 
                    className="pl-10 h-12 bg-black/40 border-white/5 text-white focus:border-primary/50 transition-all"
                    value={credentials.password}
                    onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                    required 
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-6">
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-black font-black h-12 text-lg movable-button shadow-xl shadow-primary/20" disabled={loading}>
                {loading ? "Validando..." : "Entrar al Sistema"}
              </Button>
              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                <ShieldCheck size={14} className="text-primary" />
                <span>Encriptación de Grado Médico Sys360</span>
              </div>
            </CardFooter>
          </form>
        </Card>
        
        <div className="text-center space-y-1">
          <p className="text-xs text-slate-600 font-bold">
            SOPORTE TÉCNICO DIRECTO
          </p>
          <p className="text-sm font-black text-primary">
            +505 78189040
          </p>
        </div>
      </div>
    </div>
  );
}
