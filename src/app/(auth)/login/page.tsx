
"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lock, ShieldCheck, Globe, Eye, EyeOff, ArrowRight, Zap, ShieldAlert, Mail, RefreshCcw, CheckCircle2 } from "lucide-react";
import { ToothIcon } from "@/components/ToothIcon";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1); // 1: Login, 2: Token Display, 3: Recovery
  const [officialEmail, setOfficialEmail] = useState("contacto@sys360.com");
  const [officialPassword, setOfficialPassword] = useState("123456");
  const [authId, setAuthId] = useState("");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setMounted(true);
    // Cargar credenciales oficiales desde configuración
    const savedEmail = localStorage.getItem("sys360_official_email");
    const savedPassword = localStorage.getItem("sys360_official_password");
    
    if (savedEmail) setOfficialEmail(savedEmail.trim());
    if (savedPassword) setOfficialPassword(savedPassword.trim());
    
    const lastId = sessionStorage.getItem("sys360_last_auth_id");
    if (lastId) setAuthId(lastId);
  }, []);

  const validateEmailFormat = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.toLowerCase());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const inputEmail = credentials.email.trim();

    if (!validateEmailFormat(inputEmail)) {
      setError("Formato de correo inválido.");
      return;
    }

    if (inputEmail.toLowerCase() !== officialEmail.toLowerCase()) {
      setError("Acceso Denegado: Correo electrónico no autorizado.");
      return;
    }

    if (credentials.password !== officialPassword) {
      setError("Error de Seguridad: Contraseña incorrecta.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let result = 'AUTH-';
      for (let i = 0; i < 6; i++) result += chars.charAt(Math.floor(Math.random() * chars.length));
      
      setAuthId(result);
      sessionStorage.setItem("sys360_last_auth_id", result);
      setStep(2);
      setLoading(false);
      toast({
        title: "Personal Autorizado",
        description: "Identidad verificada. Generando token de acceso...",
      });
    }, 1500);
  };

  const handleRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const inputEmail = credentials.email.trim();

    if (inputEmail.toLowerCase() !== officialEmail.toLowerCase() || credentials.password !== officialPassword) {
      setError("Datos de recuperación incorrectos.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const lastId = sessionStorage.getItem("sys360_last_auth_id");
      if (lastId) {
        setAuthId(lastId);
        setStep(2);
        toast({
          title: "ID Recuperado",
          description: "Se ha restaurado el identificador de su sesión activa.",
        });
      } else {
        setError("No hay sesiones activas para recuperar. Inicie sesión nuevamente.");
        setStep(1);
      }
      setLoading(false);
    }, 1200);
  };

  const handleAuthorize = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-green-500/20" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-primary/20" />
      </div>

      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
        <Globe size={1000} className="text-primary animate-[spin_240s_linear_infinite]" />
      </div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-6 bg-white/5 rounded-3xl shadow-2xl border border-white/10 backdrop-blur-sm transition-transform hover:scale-105 duration-500">
            <ToothIcon size={120} />
          </div>
          <div className="space-y-1">
            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-primary tracking-tighter uppercase">
              Sys360
            </h1>
            <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px]">Portal Personal Autorizado</p>
          </div>
        </div>

        {error && (
          <Alert variant="destructive" className="bg-destructive/10 border-destructive/50 text-destructive animate-in fade-in slide-in-from-top-2 shadow-2xl rounded-2xl">
            <ShieldAlert className="h-4 w-4" />
            <AlertTitle className="font-bold uppercase tracking-wider text-xs">Fallo de Validación</AlertTitle>
            <AlertDescription className="text-xs font-medium italic">
              {error}
            </AlertDescription>
          </Alert>
        )}

        <Card className="border border-white/10 shadow-2xl bg-slate-900/60 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden border-t-4 border-t-primary">
          {step === 1 ? (
            <>
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Inicio de Sesión</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Ingrese las credenciales institucionales para acceder.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Correo Electrónico</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <input 
                        type="email" 
                        placeholder="••••••••@••••.com" 
                        className="flex h-12 w-full pl-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium focus:border-primary/50 transition-all outline-none"
                        value={credentials.email}
                        onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Contraseña</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••••••"
                        className="flex h-12 w-full pl-10 pr-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium focus:border-primary/50 transition-all outline-none"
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
                    {loading ? "Validando..." : "Entrar al Sistema"}
                  </Button>
                  <div className="flex flex-col gap-2 w-full items-center">
                    <button 
                      type="button"
                      onClick={() => setStep(3)}
                      className="text-[10px] text-slate-500 font-bold uppercase tracking-widest hover:text-primary transition-colors"
                    >
                      ¿Olvidó su ID de Sesión?
                    </button>
                    <Link href="/paciente-login" className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest hover:text-primary transition-colors group">
                      <span>Acceso para Pacientes</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </CardFooter>
              </form>
            </>
          ) : step === 2 ? (
            <>
              <CardHeader className="pb-4 text-center">
                <div className="mx-auto h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <ShieldCheck className="text-primary h-6 w-6" />
                </div>
                <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Autorización Única</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Identificador generado para su ingreso seguro.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 text-center">
                <div className="p-6 bg-black/40 border border-primary/20 rounded-2xl animate-pulse">
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-2">TOKEN DE SEGURIDAD</p>
                  <p className="text-3xl font-black text-white tracking-widest font-mono">{authId}</p>
                </div>
                <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-xl border border-primary/10 text-left">
                  <Zap size={24} className="text-primary shrink-0" />
                  <p className="text-[10px] text-slate-400 font-bold leading-relaxed">
                    Este identificador confirma su sesión en el ecosistema. Presione para proceder.
                  </p>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col space-y-4">
                <Button onClick={handleAuthorize} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-12 text-lg rounded-xl shadow-lg" disabled={loading}>
                  {loading ? "Autorizando..." : "Confirmar e Ingresar"}
                </Button>
                <button 
                  onClick={() => setStep(1)} 
                  className="text-[10px] text-slate-500 font-bold uppercase tracking-widest hover:text-white transition-colors"
                >
                  Regresar al inicio
                </button>
              </CardFooter>
            </>
          ) : (
            <>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <RefreshCcw size={20} />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Recuperación</span>
                </div>
                <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Recuperar ID</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Confirme sus credenciales para ver su identificador.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleRecovery}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Correo Electrónico</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <input 
                        type="email" 
                        placeholder="••••••••@••••.com" 
                        className="flex h-12 w-full pl-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium focus:border-primary/50 transition-all outline-none"
                        value={credentials.email}
                        onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Contraseña</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••••••"
                        className="flex h-12 w-full pl-10 pr-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium focus:border-primary/50 transition-all outline-none"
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
                  <Button type="submit" className="w-full bg-primary text-primary-foreground font-black h-12 rounded-xl shadow-lg" disabled={loading}>
                    {loading ? "Recuperando..." : "Mostrar Identificador"}
                  </Button>
                  <button 
                    type="button"
                    onClick={() => { setStep(1); setError(null); }}
                    className="text-[10px] text-slate-500 font-bold uppercase tracking-widest hover:text-white transition-colors"
                  >
                    Cancelar
                  </button>
                </CardFooter>
              </form>
            </>
          )}
        </Card>

        <div className="text-center">
          <p className="text-[9px] text-slate-600 font-bold uppercase tracking-[0.3em]">
            Sys360 Security Protocol • Nicaragua
          </p>
        </div>
      </div>
    </div>
  );
}
