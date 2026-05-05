
"use client"

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { 
  Building2, 
  User, 
  Bell, 
  Shield, 
  Save, 
  QrCode, 
  Share2, 
  Copy, 
  ExternalLink, 
  Globe,
  RefreshCw
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ConfigurationPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [appUrl, setAppUrl] = useState("");
  const [customUrl, setCustomUrl] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      const origin = window.location.origin;
      setAppUrl(origin);
      const savedUrl = localStorage.getItem("sys360_custom_url");
      setCustomUrl(savedUrl || origin);
    }
  }, []);

  const handleSave = () => {
    setLoading(true);
    localStorage.setItem("sys360_custom_url", customUrl);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Configuración Guardada",
        description: "Los cambios han sido aplicados correctamente en Sys360.",
      });
    }, 1000);
  };

  const copyUrl = () => {
    const urlToCopy = customUrl || appUrl;
    navigator.clipboard.writeText(urlToCopy);
    toast({
      title: "URL Copiada",
      description: "El enlace de acceso ha sido copiado al portapapeles.",
    });
  };

  if (!mounted) return null;

  const finalUrl = customUrl || appUrl || 'https://sys360.com';
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(finalUrl)}`;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-headline font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
            Configuración del Sistema
          </h2>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em]">
            Gestión Operativa Sys360 • Modo Alto Contraste
          </p>
        </div>
      </div>

      <Tabs defaultValue="compartir" className="w-full">
        <TabsList className="flex flex-wrap h-auto p-1.5 bg-slate-900/80 border border-purple-500/20 rounded-2xl backdrop-blur-xl mb-8">
          <TabsTrigger 
            value="compartir" 
            className="gap-2 px-6 py-3 flex-1 rounded-xl font-black text-xs uppercase tracking-widest transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-purple-500/20"
          >
            <QrCode size={16} /> Compartir
          </TabsTrigger>
          <TabsTrigger 
            value="clinica" 
            className="gap-2 px-6 py-3 flex-1 rounded-xl font-black text-xs uppercase tracking-widest transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white"
          >
            <Building2 size={16} /> Clínica
          </TabsTrigger>
          <TabsTrigger 
            value="perfil" 
            className="gap-2 px-6 py-3 flex-1 rounded-xl font-black text-xs uppercase tracking-widest transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white"
          >
            <User size={16} /> Perfil
          </TabsTrigger>
          <TabsTrigger 
            value="notificaciones" 
            className="gap-2 px-6 py-3 flex-1 rounded-xl font-black text-xs uppercase tracking-widest transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white"
          >
            <Bell size={16} /> Alertas
          </TabsTrigger>
          <TabsTrigger 
            value="seguridad" 
            className="gap-2 px-6 py-3 flex-1 rounded-xl font-black text-xs uppercase tracking-widest transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white"
          >
            <Shield size={16} /> Seguridad
          </TabsTrigger>
        </TabsList>

        <TabsContent value="compartir" className="mt-0 outline-none">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-1 border-white/5 bg-slate-900/60 backdrop-blur-2xl shadow-3xl rounded-[2.5rem] overflow-hidden border-t-2 border-purple-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-white">
                  <div className="p-2 bg-purple-500/20 rounded-lg">
                    <Globe className="text-purple-400" size={20} />
                  </div>
                  URL Pública
                </CardTitle>
                <CardDescription className="text-slate-400 font-medium">Define la dirección de entrada.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="customUrl" className="text-[10px] font-black uppercase text-purple-400 tracking-[0.2em]">Dirección de Compartición</Label>
                  <div className="flex gap-2">
                    <Input 
                      id="customUrl" 
                      value={customUrl} 
                      onChange={(e) => setCustomUrl(e.target.value)}
                      className="h-12 bg-black/40 border-white/10 text-white focus:border-purple-500 transition-all rounded-xl"
                      placeholder="https://tu-clinica.com"
                    />
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={() => setCustomUrl(appUrl)}
                      className="h-12 w-12 border-white/10 hover:bg-purple-500/20 text-purple-400 rounded-xl"
                    >
                      <RefreshCw size={18} />
                    </Button>
                  </div>
                </div>
                <Button 
                  className="w-full h-12 gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:scale-[1.02] active:scale-95 transition-all font-black uppercase text-xs tracking-widest rounded-xl shadow-xl shadow-purple-500/20" 
                  onClick={handleSave} 
                  disabled={loading}
                >
                  <Save size={18} /> {loading ? "Guardando..." : "Establecer URL"}
                </Button>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 border-white/5 bg-slate-900/60 backdrop-blur-2xl shadow-3xl rounded-[2.5rem] overflow-hidden border-t-2 border-blue-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-white">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <Share2 className="text-blue-400" size={20} />
                  </div>
                  Código QR de Acceso Externo
                </CardTitle>
                <CardDescription className="text-slate-400 font-medium">Escanea este código para abrir Sys360 en cualquier dispositivo.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center p-8 space-y-8">
                <div className="p-5 bg-white rounded-[2rem] shadow-[0_0_80px_rgba(147,51,234,0.3)] hover:rotate-2 transition-transform cursor-pointer border-8 border-purple-500/10">
                  <img 
                    src={qrImageUrl} 
                    alt="QR Code Access" 
                    width={240} 
                    height={240}
                    className="rounded-xl"
                  />
                </div>
                <div className="w-full max-w-md space-y-6 text-center">
                  <div className="flex items-center gap-3 p-4 bg-black/40 rounded-2xl border border-purple-500/20">
                    <span className="text-xs font-mono truncate flex-1 text-purple-300 font-bold">{finalUrl}</span>
                    <Button variant="ghost" size="icon" onClick={copyUrl} className="hover:bg-purple-500/20 text-purple-400 h-10 w-10">
                      <Copy size={18} />
                    </Button>
                  </div>
                  <div className="flex justify-center gap-4">
                    <Button 
                      variant="outline" 
                      className="gap-2 h-12 px-8 border-white/10 text-white hover:bg-blue-600 hover:border-blue-500 rounded-xl transition-all" 
                      onClick={() => window.open(finalUrl, '_blank')}
                    >
                      <ExternalLink size={18} /> Probar Enlace
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="clinica" className="mt-0">
          <Card className="border-white/5 bg-slate-900/60 backdrop-blur-2xl shadow-3xl rounded-[2.5rem] overflow-hidden border-t-2 border-purple-500/20">
            <CardHeader className="bg-purple-500/5 p-8 border-b border-white/5">
              <CardTitle className="text-white">Información de la Clínica</CardTitle>
              <CardDescription className="text-slate-400">Estos datos aparecerán en tus facturas (C$) y comunicaciones.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-purple-400 tracking-widest">Nombre de la Clínica</Label>
                  <Input defaultValue="Sys360 OdontoGestor" className="h-12 bg-black/40 border-white/10 text-white focus:border-purple-500 rounded-xl" />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-purple-400 tracking-widest">RUC / ID Fiscal</Label>
                  <Input defaultValue="J031000000XXX" className="h-12 bg-black/40 border-white/10 text-white focus:border-purple-500 rounded-xl" />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-purple-400 tracking-widest">Teléfono de Contacto</Label>
                  <Input defaultValue="+505 78189040" className="h-12 bg-black/40 border-white/10 text-white focus:border-purple-500 rounded-xl" />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-purple-400 tracking-widest">Correo Electrónico</Label>
                  <Input defaultValue="contacto@sys360.com" className="h-12 bg-black/40 border-white/10 text-white focus:border-purple-500 rounded-xl" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-black/20 p-6 flex justify-end">
              <Button onClick={handleSave} disabled={loading} className="gap-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl px-8 h-12 font-black uppercase text-xs">
                <Save size={18} /> Guardar Cambios
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Otros TabsContent con estilos similares... */}
        <TabsContent value="perfil" className="mt-0">
          <Card className="border-white/5 bg-slate-900/60 backdrop-blur-2xl shadow-3xl rounded-[2.5rem] overflow-hidden border-t-2 border-blue-500/20">
            <CardHeader className="bg-blue-500/5 p-8 border-b border-white/5">
              <CardTitle className="text-white">Perfil del Profesional</CardTitle>
              <CardDescription className="text-slate-400">Gestiona tu información personal.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="flex items-center gap-8">
                <div className="h-32 w-32 bg-gradient-to-br from-purple-500 to-blue-500 rounded-3xl flex items-center justify-center text-white text-5xl font-black border-4 border-white/10 shadow-2xl">
                  DR
                </div>
                <div className="space-y-3">
                  <Button variant="outline" className="h-10 border-white/10 text-white hover:bg-blue-500 rounded-xl">Cambiar Foto</Button>
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Máximo 2MB (JPG, PNG)</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-blue-400 tracking-widest">Nombre Completo</Label>
                  <Input defaultValue="Dr. Sys360 Admin" className="h-12 bg-black/40 border-white/10 text-white focus:border-blue-500 rounded-xl" />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-blue-400 tracking-widest">Especialidad</Label>
                  <Input defaultValue="Odontología General / Ortodoncia" className="h-12 bg-black/40 border-white/10 text-white focus:border-blue-500 rounded-xl" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-black/20 p-6 flex justify-end">
              <Button onClick={handleSave} disabled={loading} className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl px-8 h-12 font-black uppercase text-xs">
                <Save size={18} /> Guardar Perfil
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notificaciones" className="mt-0">
          <Card className="border-white/5 bg-slate-900/60 backdrop-blur-2xl shadow-3xl rounded-[2.5rem] overflow-hidden border-t-2 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white">Preferencias de Alertas</CardTitle>
              <CardDescription className="text-slate-400">Configura las notificaciones automáticas.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              {[
                { title: "Aviso de Citas", desc: "15 minutos antes de cada cita." },
                { title: "Bajo Stock", desc: "Notificar cuando un insumo se agote." },
                { title: "Reportes", desc: "Enviar resumen semanal al correo." }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-black/40 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-all">
                  <div className="space-y-1">
                    <Label className="text-sm font-black text-white uppercase tracking-wider">{item.title}</Label>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                  <Switch className="data-[state=checked]:bg-purple-600" defaultChecked={i < 2} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seguridad" className="mt-0">
          <Card className="border-white/5 bg-slate-900/60 backdrop-blur-2xl shadow-3xl rounded-[2.5rem] overflow-hidden border-t-2 border-red-500/20">
            <CardHeader className="bg-red-500/5 p-8 border-b border-white/5">
              <CardTitle className="text-white">Seguridad de la Cuenta</CardTitle>
              <CardDescription className="text-slate-400">Administra tu acceso seguro.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-red-400 tracking-widest">Contraseña Actual</Label>
                <Input type="password" placeholder="••••••••" className="h-12 bg-black/40 border-white/10 text-white focus:border-red-500 rounded-xl" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-red-400 tracking-widest">Nueva Contraseña</Label>
                  <Input type="password" placeholder="••••••••" className="h-12 bg-black/40 border-white/10 text-white focus:border-red-500 rounded-xl" />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-red-400 tracking-widest">Confirmar Contraseña</Label>
                  <Input type="password" placeholder="••••••••" className="h-12 bg-black/40 border-white/10 text-white focus:border-red-500 rounded-xl" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-black/20 p-6 flex justify-end">
              <Button variant="destructive" className="rounded-xl px-8 h-12 font-black uppercase text-xs tracking-widest shadow-xl shadow-red-500/20">
                Actualizar Seguridad
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
