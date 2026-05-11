"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lock, ShieldCheck, Globe, Eye, EyeOff, ArrowRight, Zap, ShieldAlert, Mail, RefreshCcw } from "lucide-react";
import { ToothIcon } from "@/components/ToothIcon";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1); // 1: Login, 2: Token Display, 3: Recovery
  
  // Credenciales oficiales de la clínica
  const [officialEmail, setOfficialEmail] = useState("contacto@sys360.com");
  const [officialPassword, setOfficialPassword] = useState("1274");
  
  const [authId, setAuthId] = useState("");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setMounted(true);
    const savedEmail = localStorage.getItem("sys360_official_email");
    const savedPassword = localStorage.getItem("sys360_official_password");
    
    if (savedEmail) setOfficialEmail(savedEmail.trim().toLowerCase());
    if (savedPassword) setOfficialPassword(savedPassword.trim());
    
    const lastId = sessionStorage.getItem("sys360_last_auth_id");
    if (lastId) setAuthId(lastId);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    setTimeout(() => {
      const inputEmail = credentials.email.trim().toLowerCase();
      const inputPass = credentials.password.trim();

      const targetEmail = officialEmail.trim().toLowerCase();
      const targetPass = officialPassword.trim();

      if (inputEmail !== targetEmail) {
        setError("Fallo de Autenticación: El correo electrónico ingresado no coincide con el registro oficial de Sys360.");
        setLoading(false);
        return;
      }

      if (inputPass !== targetPass) {
        setError("Error de Seguridad: La contraseña maestra ingresada es incorrecta.");
        setLoading(false);
        return;
      }

      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let result = 'AUTH-';
      for (let i = 0; i < 6; i++) result += chars.charAt(Math.floor(Math.random() * chars.length));
      
      setAuthId(result);
      sessionStorage.setItem("sys360_last_auth_id", result);
      setStep(2);
      setLoading(false);
      toast({
        title: "Identidad Verificada",
        description: "Acceso concedido al personal autorizado de Sys360.",
      });
    }, 1000);
  };

  const handleRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    setTimeout(() => {
      const inputEmail = credentials.email.trim().toLowerCase();
      const inputPass = credentials.password.trim();
      const targetEmail = officialEmail.trim().toLowerCase();
      const targetPass = officialPassword.trim();

      if (inputEmail !== targetEmail || inputPass !== targetPass) {
        setError("Datos de recuperación inválidos. Verifique sus credenciales.");
        setLoading(false);
        return;
      }

      const lastId = sessionStorage.getItem("sys360_last_auth_id");
      if (lastId) {
        setAuthId(lastId);
        setStep(2);
        toast({
          title: "Token Recuperado",
          description: "Se ha restaurado su identificador de sesión con éxito.",
        });
      } else {
        setError("No se encontró una sesión previa activa.");
        setStep(1);
      }
      setLoading(false);
    }, 1200);
  };

  const handleAuthorize = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 800);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Elementos visuales de fondo con colores Sys360: Morado, Rosado, Amarillo */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-primary/40" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full blur-[150px] animate-pulse bg-secondary/30" />
        <div className="absolute top-[40%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] animate-pulse bg-accent/20" />
      </div>

      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
        <Globe size={1000} className="text-primary animate-[spin_240s_linear_infinite]" />
      </div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-6 bg-white/5 rounded-[2.5rem] shadow-2xl border border-white/10 backdrop-blur-xl transition-transform hover:scale-105 duration-500">
            <ToothIcon size={120} />
          </div>
          <div className="space-y-1">
            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent via-secondary to-primary tracking-tighter uppercase">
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

        <Card className="border border-white/10 shadow-3xl bg-slate-950/60 backdrop-blur-3xl rounded-[3rem] overflow-hidden border-t-4 border-t-primary">
          {step === 1 ? (
            <>
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-white font-black uppercase tracking-tight">Acceso Institucional</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Ingrese sus credenciales de staff Sys360.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-primary font-black text-[10px] uppercase tracking-widest ml-1">Correo Oficial</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <Input 
                        type="email" 
                        placeholder="admin@sys360.com" 
                        className="h-12 pl-10 bg-black/40 border-white/10 rounded-2xl text-white font-bold focus:border-primary/50 outline-none"
                        value={credentials.email}
                        onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-primary font-black text-[10px] uppercase tracking-widest ml-1">Contraseña Maestra</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 h-4 w-4 text-secondary" />
                      <Input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••"
                        className="h-12 pl-10 pr-10 bg-black/40 border-white/10 rounded-2xl text-white font-bold focus:border-primary/50 outline-none"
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
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-14 text-lg rounded-2xl shadow-xl transition-all" disabled={loading}>
                    {loading ? "Verificando..." : "Validar Acceso"}
                  </Button>
                  <div className="flex flex-col gap-2 w-full items-center">
                    <button 
                      type="button"
                      onClick={() => { setStep(3); setError(null); }}
                      className="text-[10px] text-slate-500 font-black uppercase tracking-widest hover:text-accent transition-colors"
                    >
                      ¿Olvidó su ID de Sesión?
                    </button>
                    <Link href="/paciente-login" className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-black uppercase tracking-widest hover:text-secondary transition-colors group">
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
                <CardTitle className="text-xl text-white font-black uppercase tracking-tight">Autorización Activa</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Token institucional generado.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 text-center">
                <div className="p-8 bg-black/40 border-2 border-primary/20 rounded-[2rem] animate-pulse">
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-3">ID DE SESIÓN</p>
                  <p className="text-4xl font-black text-white tracking-widest font-mono">{authId}</p>
                </div>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest leading-relaxed">
                  Identificador verificado por el protocolo de seguridad Sys360.
                </p>
              </CardContent>
              <CardFooter className="flex flex-col space-y-4">
                <Button onClick={handleAuthorize} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black h-14 text-lg rounded-2xl shadow-2xl" disabled={loading}>
                  {loading ? "Sincronizando..." : "Ingresar al Ecosistema"}
                </Button>
                <button 
                  onClick={() => setStep(1)} 
                  className="text-[10px] text-slate-500 font-black uppercase tracking-widest hover:text-white transition-colors"
                >
                  Cerrar Sesión Actual
                </button>
              </CardFooter>
            </>
          ) : (
            <>
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2 text-accent mb-2">
                  <RefreshCcw size={20} />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Recuperación</span>
                </div>
                <CardTitle className="text-xl text-white font-black uppercase tracking-tight">Recuperar Token</CardTitle>
                <CardDescription className="text-slate-400 font-medium italic">
                  Confirme sus credenciales maestras.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleRecovery}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-primary font-black text-[10px] uppercase tracking-widest ml-1">Correo Oficial</Label>
                    <Input 
                      type="email" 
                      className="h-12 bg-black/40 border-white/10 rounded-2xl text-white font-bold"
                      value={credentials.email}
                      onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-primary font-black text-[10px] uppercase tracking-widest ml-1">Contraseña</Label>
                    <Input 
                      type="password"
                      className="h-12 bg-black/40 border-white/10 rounded-2xl text-white font-bold"
                      value={credentials.password}
                      onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                      required 
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4">
                  <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-black h-14 rounded-2xl shadow-xl" disabled={loading}>
                    {loading ? "Buscando..." : "Mostrar Token Activo"}
                  </Button>
                  <button 
                    type="button"
                    onClick={() => { setStep(1); setError(null); }}
                    className="text-[10px] text-slate-500 font-black uppercase tracking-widest hover:text-white transition-colors"
                  >
                    Cancelar
                  </button>
                </CardFooter>
              </form>
            </>
          )}
        </Card>

        <div className="text-center">
          <p className="text-[9px] text-slate-700 font-black uppercase tracking-[0.4em]">
            Sys360 Security • Morado Pink Gold Protocol
          </p>
        </div>
      </div>
    </div>
  );
}