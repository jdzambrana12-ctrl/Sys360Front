
"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lock, ShieldCheck, Globe, Eye, EyeOff, ArrowRight, Zap, ShieldAlert, Mail, UserCog, History, RefreshCcw, CheckCircle2 } from "lucide-react";
import { ToothIcon } from "@/components/ToothIcon";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [credentials, setCredentials] = useState({ email: "", pin: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1); // 1: Email Verification, 2: PIN Entry, 3: Token Display, 4: Recovery
  const [officialEmail, setOfficialEmail] = useState("contacto@sys360.com");
  const [assignedPin, setAssignedPin] = useState("");
  const [authId, setAuthId] = useState("");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setMounted(true);
    // Cargar correo oficial desde configuración
    const savedEmail = localStorage.getItem("sys360_official_email");
    if (savedEmail) {
      setOfficialEmail(savedEmail.trim());
    }
    
    // Recuperar PIN y ID previos si existen en la sesión
    const savedPin = sessionStorage.getItem("sys360_assigned_pin");
    if (savedPin) setAssignedPin(savedPin);
    
    const lastId = sessionStorage.getItem("sys360_last_auth_id");
    if (lastId) setAuthId(lastId);
  }, []);

  const validateEmailFormat = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.toLowerCase());
  };

  const handleVerifyEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const inputEmail = credentials.email.trim();

    if (!validateEmailFormat(inputEmail)) {
      setError("Formato de correo inválido. Por favor ingrese un correo real.");
      return;
    }

    if (inputEmail.toLowerCase() !== officialEmail.toLowerCase()) {
      setError("Acceso Denegado: Este correo no está autorizado como personal clínico.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      // Generar un PIN aleatorio de 4 dígitos para esta sesión
      const newPin = Math.floor(1000 + Math.random() * 9000).toString();
      setAssignedPin(newPin);
      sessionStorage.setItem("sys360_assigned_pin", newPin);
      setStep(2);
      setLoading(false);
      toast({
        title: "Identidad Verificada",
        description: `PIN ASIGNADO: ${newPin}. Ingréselo para autorizar su sesión.`,
      });
    }, 1500);
  };

  const generateAuthId = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let result = 'AUTH-';
    for (let i = 0; i < 6; i++) result += chars.charAt(Math.floor(Math.random() * chars.length));
    sessionStorage.setItem("sys360_last_auth_id", result);
    return result;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (credentials.pin !== assignedPin) {
      setError("Error de Credencial: El PIN ingresado no coincide con el asignado por el sistema.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const newId = generateAuthId();
      setAuthId(newId);
      setStep(3);
      setLoading(false);
      toast({
        title: "Personal Autorizado",
        description: "Generando identificador de sesión único...",
      });
    }, 1200);
  };

  const handleRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const inputEmail = credentials.email.trim();

    if (inputEmail.toLowerCase() !== officialEmail.toLowerCase() || credentials.pin !== assignedPin) {
      setError("Datos de recuperación incorrectos. Verifique su correo y su PIN asignado.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const lastId = sessionStorage.getItem("sys360_last_auth_id");
      if (lastId) {
        setAuthId(lastId);
        setStep(3);
        toast({
          title: "ID Recuperado",
          description: "Se ha restaurado el identificador de su sesión activa.",
        });
      } else {
        setError("No se encontró un ID previo. Por favor inicie sesión normalmente.");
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
                <div className="flex items-center gap-2 text-primary mb-2">
                  <Mail size={20} />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Fase 1: Identificación</span>
                </div>
                <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Validación de Correo</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Ingrese su correo institucional para recibir su PIN de acceso.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleVerifyEmail}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Correo Electrónico Oficial</Label>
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
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-12 text-lg rounded-xl shadow-lg transition-all" disabled={loading}>
                    {loading ? "Verificando..." : "Verificar y Solicitar PIN"}
                  </Button>
                  <div className="flex flex-col gap-2 w-full items-center">
                    <button 
                      type="button"
                      onClick={() => setStep(4)}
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
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <Lock size={20} />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Fase 2: Autorización</span>
                </div>
                <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Ingresar PIN</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  El sistema le ha asignado un PIN temporal para esta sesión.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl flex items-center gap-3 mb-2">
                    <CheckCircle2 className="text-primary shrink-0" size={20} />
                    <p className="text-[10px] text-slate-300 font-bold leading-tight">
                      Correo validado con éxito. Por favor ingrese el PIN numérico asignado para continuar.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">PIN de Usuario Asignado</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••"
                        className="flex h-12 w-full pl-10 pr-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium focus:border-primary/50 transition-all outline-none"
                        value={credentials.pin}
                        onChange={(e) => setCredentials({...credentials, pin: e.target.value.replace(/\D/g, '')})}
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
                    {loading ? "Validando PIN..." : "Validar e Ingresar"}
                  </Button>
                  <button 
                    type="button"
                    onClick={() => { setStep(1); setError(null); }}
                    className="text-[10px] text-slate-500 font-bold uppercase tracking-widest hover:text-white transition-colors"
                  >
                    Regresar
                  </button>
                </CardFooter>
              </form>
            </>
          ) : step === 3 ? (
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
                    Este ID es obligatorio para autorizar la entrada. Confirme su identidad para proceder.
                  </p>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col space-y-4">
                <Button onClick={handleAuthorize} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-12 text-lg rounded-xl shadow-lg" disabled={loading}>
                  {loading ? "Autorizando..." : "Confirmar Acceso"}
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
                  <History size={20} />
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
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Correo Electrónico Oficial</Label>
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
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">PIN Numérico Asignado</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••"
                        className="flex h-12 w-full pl-10 pr-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium focus:border-primary/50 transition-all outline-none"
                        value={credentials.pin}
                        onChange={(e) => setCredentials({...credentials, pin: e.target.value.replace(/\D/g, '')})}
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
                    <RefreshCcw size={18} className={loading ? "animate-spin mr-2" : "mr-2"} />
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
            Sys360 Security Protocol • Fase de Doble Verificación • Nicaragua
          </p>
        </div>
      </div>
    </div>
  );
}
