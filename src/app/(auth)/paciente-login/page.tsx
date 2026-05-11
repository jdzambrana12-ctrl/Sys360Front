"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { User, ShieldCheck, Globe, Eye, EyeOff, AlertCircle, ArrowLeft, Key, Mail, RefreshCcw, CheckCircle2 } from "lucide-react";
import { ToothIcon } from "@/components/ToothIcon";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function PatientLoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [credentials, setCredentials] = useState({ patientId: "", password: "" });
  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1); // 1: Login, 2: Access Token Display, 3: Recovery Form, 4: Recovery Success
  const [patientIdDisplay, setPatientIdDisplay] = useState("");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setMounted(true);
    const savedId = sessionStorage.getItem("sys360_recovered_patient_id");
    if (savedId) {
      setCredentials(prev => ({ ...prev, patientId: savedId }));
    }
  }, []);

  const generatePatientId = () => {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `P${num}`;
  };

  const generateSessionToken = () => {
    const chars = '0123456789ABCDEF';
    let res = 'PAT-';
    for (let i = 0; i < 6; i++) res += chars.charAt(Math.floor(Math.random() * chars.length));
    return res;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (credentials.patientId.trim().length !== 5) {
      setError("El ID de Paciente debe tener exactamente 5 caracteres (ej. P1234).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(credentials.password)) {
      setError("La contraseña debe ser su correo electrónico registrado.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const token = generateSessionToken();
      setPatientIdDisplay(token);
      setStep(2);
      setLoading(false);
      toast({
        title: "Acceso Autorizado",
        description: "Bienvenido al portal de pacientes de Sys360.",
      });
    }, 1200);
  };

  const handleRecoverId = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(recoveryEmail)) {
      setError("Por favor, ingrese un correo de Google válido.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      let recoveredId = sessionStorage.getItem("sys360_recovered_patient_id");
      if (!recoveredId || recoveredId.length !== 5) {
        recoveredId = generatePatientId();
        sessionStorage.setItem("sys360_recovered_patient_id", recoveredId);
      }
      setPatientIdDisplay(recoveredId);
      setStep(4);
      setLoading(false);
      toast({
        title: "ID Localizado",
        description: "Su identificador de paciente ha sido recuperado con éxito.",
      });
    }, 1500);
  };

  const finalizeAccess = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 800);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Colores Sys360: Morado, Rosado, Amarillo */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-primary/30" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-secondary/20" />
        <div className="absolute bottom-[20%] left-[10%] w-[40%] h-[40%] rounded-full blur-[100px] animate-pulse bg-accent/10" />
      </div>

      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
        <Globe size={1000} className="text-primary animate-[spin_300s_linear_infinite]" />
      </div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-5 bg-white/5 rounded-[2rem] shadow-2xl border border-white/10 backdrop-blur-xl">
            <ToothIcon size={100} />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary tracking-tighter uppercase">
              Portal Paciente
            </h1>
            <p className="text-primary font-bold tracking-[0.4em] uppercase text-[9px]">Sys360 OdontoGestor</p>
          </div>
        </div>

        {error && (
          <Alert variant="destructive" className="bg-destructive/10 border-destructive/50 text-destructive animate-in fade-in slide-in-from-top-2 shadow-2xl rounded-[1.5rem]">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="font-bold uppercase tracking-wider text-xs">Fallo de Validación</AlertTitle>
            <AlertDescription className="text-xs font-medium italic">
              {error}
            </AlertDescription>
          </Alert>
        )}

        <Card className="border border-white/10 shadow-3xl bg-slate-950/60 backdrop-blur-3xl rounded-[3rem] overflow-hidden border-t-4 border-t-secondary">
          {step === 1 ? (
            <>
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-white font-black uppercase tracking-tight">Acceso Seguro</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  ID de 5 caracteres y su correo registrado.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-primary font-black text-[10px] uppercase tracking-widest ml-1">ID Paciente (5 Caracteres)</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <input 
                        type="text" 
                        placeholder="P1234" 
                        maxLength={5}
                        className="flex h-12 w-full pl-10 rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-white font-bold placeholder:text-slate-700 focus:border-secondary/50 transition-all outline-none"
                        value={credentials.patientId}
                        onChange={(e) => setCredentials({...credentials, patientId: e.target.value.toUpperCase()})}
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-primary font-black text-[10px] uppercase tracking-widest ml-1">Contraseña (Su Email)</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="paciente@google.com"
                        className="flex h-12 w-full pl-10 pr-10 rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-white font-bold placeholder:text-slate-700 focus:border-secondary/50 transition-all outline-none"
                        value={credentials.password}
                        onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                        required 
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-slate-500 hover:text-secondary transition-colors focus:outline-none"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                  <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black h-14 text-lg rounded-2xl shadow-xl transition-all" disabled={loading}>
                    {loading ? "Iniciando..." : "Entrar al Portal"}
                  </Button>
                  
                  <div className="flex flex-col gap-2 w-full items-center">
                    <button 
                      type="button"
                      onClick={() => { setStep(3); setError(null); }}
                      className="text-[10px] text-slate-500 font-black uppercase tracking-widest hover:text-accent transition-colors"
                    >
                      ¿Olvidó su ID de Paciente?
                    </button>
                    <Link href="/login" className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-black uppercase tracking-widest hover:text-white transition-colors">
                      <ArrowLeft size={14} />
                      <span>Volver a Staff Médico</span>
                    </Link>
                  </div>
                </CardFooter>
              </form>
            </>
          ) : step === 2 ? (
            <>
              <CardHeader className="pb-4 text-center">
                <div className="mx-auto h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                  <Key className="text-secondary h-6 w-6" />
                </div>
                <CardTitle className="text-xl text-white font-black uppercase tracking-tight">Token de Acceso</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-center">
                <div className="p-8 bg-black/40 border-2 border-secondary/20 rounded-[2rem] animate-pulse">
                  <p className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] mb-3">AUTORIZACIÓN ACTIVA</p>
                  <p className="text-4xl font-black text-white tracking-widest font-mono">{patientIdDisplay}</p>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col space-y-4">
                <Button onClick={finalizeAccess} className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-black h-14 text-lg rounded-2xl shadow-xl" disabled={loading}>
                  {loading ? "Entrando..." : "Confirmar e Ingresar"}
                </Button>
              </CardFooter>
            </>
          ) : step === 3 ? (
            <>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2 text-accent mb-2">
                  <RefreshCcw size={20} />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Recuperación</span>
                </div>
                <CardTitle className="text-xl text-white font-black uppercase tracking-tight">Recuperar con Google</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Ingrese su correo de Google registrado.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleRecoverId}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-primary font-black text-[10px] uppercase tracking-widest ml-1">Email de Google</Label>
                    <input 
                      type="email" 
                      placeholder="paciente@gmail.com" 
                      className="flex h-12 w-full rounded-2xl border border-white/10 bg-black/40 px-4 text-white font-bold focus:border-accent outline-none"
                      value={recoveryEmail}
                      onChange={(e) => setRecoveryEmail(e.target.value)}
                      required 
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-black h-14 text-lg rounded-2xl shadow-xl transition-all" disabled={loading}>
                    {loading ? "Buscando..." : "Localizar mi ID"}
                  </Button>
                  <button onClick={() => setStep(1)} className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Cancelar</button>
                </CardFooter>
              </form>
            </>
          ) : (
            <div className="p-8 text-center space-y-6">
              <CheckCircle2 size={64} className="mx-auto text-secondary" />
              <div className="p-8 bg-black/40 border-2 border-secondary/20 rounded-[2rem]">
                <p className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] mb-2">SU ID DE PACIENTE</p>
                <p className="text-4xl font-black text-white tracking-widest font-mono">{patientIdDisplay}</p>
              </div>
              <Button onClick={() => setStep(1)} className="w-full bg-secondary font-black h-12 rounded-2xl">Regresar al Inicio</Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}