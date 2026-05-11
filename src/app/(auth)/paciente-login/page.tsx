
"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lock, User, ShieldCheck, Globe, Eye, EyeOff, AlertCircle, ArrowLeft, Key, Mail, RefreshCcw, CheckCircle2 } from "lucide-react";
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
    // Recuperar el ID de paciente si fue recuperado previamente
    const savedId = sessionStorage.getItem("sys360_recovered_patient_id");
    if (savedId) {
      setCredentials(prev => ({ ...prev, patientId: savedId }));
    }
  }, []);

  const generatePatientId = () => {
    // Generar un ID de exactamente 5 caracteres (ej. P1234)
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

    // Validar que la contraseña sea un correo electrónico válido
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(credentials.password)) {
      setError("La contraseña debe ser su correo electrónico registrado (ej. usuario@gmail.com).");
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
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-green-500/20" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-primary/20" />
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
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-white tracking-tighter uppercase">
              Portal Paciente
            </h1>
            <p className="text-primary font-bold tracking-[0.4em] uppercase text-[9px]">Sys360 OdontoGestor</p>
          </div>
        </div>

        {error && (
          <Alert variant="destructive" className="bg-destructive/10 border-destructive/50 text-destructive animate-in fade-in slide-in-from-top-2 shadow-2xl rounded-2xl">
            <AlertCircle className="h-4 w-4" />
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
                <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Acceso Seguro</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Ingrese su ID de Paciente (5 caracteres) y su correo registrado.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">ID de Paciente (5 Caracteres)</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <input 
                        type="text" 
                        placeholder="P1234" 
                        maxLength={5}
                        className="flex h-12 w-full pl-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium placeholder:text-slate-700 focus:border-primary/50 transition-all outline-none"
                        value={credentials.patientId}
                        onChange={(e) => setCredentials({...credentials, patientId: e.target.value.toUpperCase()})}
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Contraseña (Correo Electrónico)</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="ejemplo@gmail.com"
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
                  
                  <div className="flex flex-col gap-2 w-full items-center">
                    <button 
                      type="button"
                      onClick={() => { setStep(3); setError(null); }}
                      className="text-[10px] text-slate-500 font-bold uppercase tracking-widest hover:text-primary transition-colors"
                    >
                      ¿Olvidó su ID de Paciente?
                    </button>
                    <Link href="/login" className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest hover:text-white transition-colors">
                      <ArrowLeft size={14} />
                      <span>Volver a Personal Clínico</span>
                    </Link>
                  </div>
                </CardFooter>
              </form>
            </>
          ) : step === 2 ? (
            <>
              <CardHeader className="pb-4 text-center">
                <div className="mx-auto h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <Key className="text-primary h-6 w-6" />
                </div>
                <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Token de Acceso</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Su identificador de sesión temporal.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 text-center">
                <div className="p-6 bg-green-950/20 border border-primary/10 rounded-2xl animate-pulse">
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">AUTORIZACIÓN ACTIVA</p>
                  <p className="text-3xl font-black text-white tracking-widest font-mono">{patientIdDisplay}</p>
                </div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                  Protocolo de Seguridad • Sys360
                </p>
              </CardContent>
              <CardFooter className="flex flex-col space-y-4">
                <Button onClick={finalizeAccess} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-12 text-lg rounded-xl shadow-lg" disabled={loading}>
                  {loading ? "Sincronizando..." : "Confirmar e Ingresar"}
                </Button>
                <button 
                  onClick={() => setStep(1)} 
                  className="text-[10px] text-slate-500 font-bold uppercase tracking-widest hover:text-white transition-colors"
                >
                  Regresar
                </button>
              </CardFooter>
            </>
          ) : step === 3 ? (
            <>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <RefreshCcw size={20} />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Recuperación de ID</span>
                </div>
                <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Recuperar con Google</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Ingrese su correo electrónico registrado para recuperar su ID de 5 caracteres.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleRecoverId}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Correo de Google Registrado</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <input 
                        type="email" 
                        placeholder="ejemplo@gmail.com" 
                        className="flex h-12 w-full pl-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium focus:border-primary/50 transition-all outline-none"
                        value={recoveryEmail}
                        onChange={(e) => setRecoveryEmail(e.target.value)}
                        required 
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-12 text-lg rounded-xl shadow-lg transition-all" disabled={loading}>
                    {loading ? "Localizando..." : "Localizar mi ID"}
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
          ) : (
            <>
              <CardHeader className="pb-4 text-center">
                <div className="mx-auto h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <CheckCircle2 className="text-primary h-6 w-6" />
                </div>
                <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">ID Recuperado</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Utilice este ID de 5 caracteres para ingresar a su cuenta.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 text-center">
                <div className="p-8 bg-black/40 border border-primary/20 rounded-2xl">
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-2">SU ID DE PACIENTE</p>
                  <p className="text-3xl font-black text-white tracking-widest font-mono">{patientIdDisplay}</p>
                </div>
                <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                  <p className="text-[10px] text-slate-400 font-bold leading-relaxed italic">
                    Guarde este ID. Es necesario para su ingreso junto con su correo electrónico como contraseña.
                  </p>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col space-y-4">
                <Button onClick={() => setStep(1)} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-12 text-lg rounded-xl shadow-lg">
                  Regresar al Inicio de Sesión
                </Button>
              </CardFooter>
            </>
          )}
        </Card>

        <div className="text-center">
          <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">
            Sys360 Nicaragua • Soporte: <span className="text-primary">+505 78189040</span>
          </p>
        </div>
      </div>
    </div>
  );
}
