
"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lock, User, ShieldCheck, Globe, Eye, EyeOff, AlertCircle, ArrowRight, Zap, ShieldAlert } from "lucide-react";
import { ToothIcon } from "@/components/ToothIcon";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1); // 1: Login, 2: Authorization ID
  const [authId, setAuthId] = useState("");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setMounted(true);
  }, []);

  const validateEmail = (email: string) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
  };

  const generateAuthId = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let result = 'SYS-';
    for (let i = 0; i < 4; i++) result += chars.charAt(Math.floor(Math.random() * chars.length));
    result += '-';
    for (let i = 0; i < 4; i++) result += chars.charAt(Math.floor(Math.random() * chars.length));
    return result;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // 1. Validar formato de email
    if (!validateEmail(credentials.email)) {
      setError("El formato del correo electrónico no es válido. Por favor, use una cuenta real (ej. usuario@sys360.com).");
      return;
    }

    // 2. Validar que la contraseña no esté vacía
    if (credentials.password.length < 4) {
      setError("La contraseña es demasiado corta o inválida para este correo institucional.");
      return;
    }

    setLoading(true);

    // Mock login logic - Simulación de verificación con base de datos institucional
    setTimeout(() => {
      // Credenciales de prueba: admin@sys360.com / admin123
      if (
        (credentials.email === "admin@sys360.com" && credentials.password === "admin123") ||
        (credentials.email.includes("@sys360.com") && credentials.password.length >= 6)
      ) {
        setAuthId(generateAuthId());
        setStep(2);
        setLoading(false);
        toast({
          title: "Credenciales Validadas",
          description: "Generando identificador de sesión único...",
        });
      } else {
        setError("Acceso denegado. El correo o la contraseña no coinciden con nuestros registros de seguridad.");
        setLoading(false);
      }
    }, 1500);
  };

  const handleAuthorize = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Animated Gradient */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-primary/20" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-blue-900/20" />
      </div>

      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
        <Globe size={1000} className="text-primary animate-[spin_240s_linear_infinite]" />
      </div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-6 bg-white/5 rounded-3xl shadow-2xl border border-white/10 backdrop-blur-sm transition-transform hover:scale-105 duration-500">
            <ToothIcon size={140} />
          </div>
          <div className="space-y-1">
            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-primary tracking-tighter uppercase">
              Sys360
            </h1>
            <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px]">CLÍNICA ODONTOLÓGICA</p>
          </div>
        </div>

        {error && (
          <Alert variant="destructive" className="bg-red-950/40 border-red-500/50 text-red-200 animate-in fade-in slide-in-from-top-2 shadow-2xl">
            <ShieldAlert className="h-4 w-4" />
            <AlertTitle className="font-bold uppercase tracking-wider text-xs">Error de Seguridad</AlertTitle>
            <AlertDescription className="text-xs font-medium italic">
              {error}
            </AlertDescription>
          </Alert>
        )}

        <Card className="border border-white/10 shadow-2xl bg-slate-900/60 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden border-t-4 border-t-primary">
          {step === 1 ? (
            <>
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Acceso Maestro</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Valide su identidad institucional para ingresar.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Correo Electrónico</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                      <input 
                        type="email" 
                        placeholder="ejemplo@sys360.com" 
                        className="flex h-12 w-full pl-10 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white font-medium placeholder:text-slate-700 focus:border-primary/50 transition-all outline-none"
                        value={credentials.email}
                        onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-primary font-bold text-[10px] uppercase tracking-widest ml-1">Contraseña</Label>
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
                    {loading ? "Verificando..." : "Sincronizar Acceso"}
                  </Button>
                  
                  <Link href="/paciente-login" className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest hover:text-primary transition-colors group">
                    <span>Acceso para Pacientes</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </CardFooter>
              </form>
            </>
          ) : (
            <>
              <CardHeader className="pb-4 text-center">
                <div className="mx-auto h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <ShieldCheck className="text-primary h-6 w-6" />
                </div>
                <CardTitle className="text-xl text-white font-bold uppercase tracking-tight">Autorización Única</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Identificador generado para esta sesión específica.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 text-center">
                <div className="p-6 bg-black/40 border border-primary/20 rounded-2xl animate-pulse">
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-2">ID DE ACCESO TEMPORAL</p>
                  <p className="text-3xl font-black text-white tracking-widest font-mono">{authId}</p>
                </div>
                <div className="flex items-center gap-3 p-4 bg-blue-900/10 rounded-xl border border-blue-900/20 text-left">
                  <Zap size={24} className="text-primary shrink-0" />
                  <p className="text-[10px] text-slate-400 font-bold leading-relaxed">
                    Este ID garantiza que su sesión es única y segura. Confirme para autorizar el ingreso al ecosistema.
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
                  Cancelar y volver
                </button>
              </CardFooter>
            </>
          )}
        </Card>

        <div className="text-center">
          <p className="text-[9px] text-slate-600 font-bold uppercase tracking-[0.3em]">
            Sys360 Security Protocol v5.0 • Nicaragua
          </p>
        </div>
      </div>
    </div>
  );
}
