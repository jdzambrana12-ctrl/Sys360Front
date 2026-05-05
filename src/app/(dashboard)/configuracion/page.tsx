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
  RefreshCw,
  Zap,
  Palette,
  Layout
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
          <h2 className="text-5xl font-headline font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 tracking-tight">
            Gestión del Sistema
          </h2>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.4em] flex items-center gap-2">
            <Zap size={14} className="text-yellow-400" />
            Configuración Operativa • Estilo Multicolor
          </p>
        </div>
      </div>

      <Tabs defaultValue="compartir" className="w-full">
        <TabsList className="flex flex-wrap h-auto p-2 bg-slate-950/80 border border-white/5 rounded-[2rem] backdrop-blur-3xl mb-10 shadow-2xl">
          <TabsTrigger 
            value="compartir" 
            className="gap-2 px-8 py-4 flex-1 rounded-2xl font-black text-xs uppercase tracking-widest transition-all data-[state=active]:bg-yellow-500 data-[state=active]:text-black data-[state=active]:shadow-xl data-[state=active]:shadow-yellow-500/20"
          >
            <QrCode size={18} /> Compartir
          </TabsTrigger>
          <TabsTrigger 
            value="clinica" 
            className="gap-2 px-8 py-4 flex-1 rounded-2xl font-black text-xs uppercase tracking-widest transition-all data-[state=active]:bg-pink-600 data-[state=active]:text-white data-[state=active]:shadow-xl data-[state=active]:shadow-pink-500/20"
          >
            <Building2 size={18} /> Clínica
          </TabsTrigger>
          <TabsTrigger 
            value="perfil" 
            className="gap-2 px-8 py-4 flex-1 rounded-2xl font-black text-xs uppercase tracking-widest transition-all data-[state=active]:bg-sky-500 data-[state=active]:text-black data-[state=active]:shadow-xl data-[state=active]:shadow-sky-500/20"
          >
            <User size={18} /> Perfil
          </TabsTrigger>
          <TabsTrigger 
            value="seguridad" 
            className="gap-2 px-8 py-4 flex-1 rounded-2xl font-black text-xs uppercase tracking-widest transition-all data-[state=active]:bg-purple-600 data-[state=active]:text-white data-[state=active]:shadow-xl data-[state=active]:shadow-purple-500/20"
          >
            <Shield size={18} /> Seguridad
          </TabsTrigger>
        </TabsList>

        <TabsContent value="compartir" className="mt-0 outline-none">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-1 border-yellow-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] border-t-4 border-t-yellow-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-white font-black">
                  <div className="p-2 bg-yellow-500/20 rounded-xl">
                    <Globe className="text-yellow-400" size={24} />
                  </div>
                  URL Pública
                </CardTitle>
                <CardDescription className="text-slate-400 font-bold">Configura el punto de acceso.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="customUrl" className="text-[10px] font-black uppercase text-yellow-400 tracking-widest">Enlace de Compartición</Label>
                  <div className="flex gap-2">
                    <Input 
                      id="customUrl" 
                      value={customUrl} 
                      onChange={(e) => setCustomUrl(e.target.value)}
                      className="h-14 bg-black/60 border-yellow-500/20 text-white focus:border-yellow-500 transition-all rounded-2xl font-mono text-xs"
                    />
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={() => setCustomUrl(appUrl)}
                      className="h-14 w-14 border-yellow-500/20 hover:bg-yellow-500/20 text-yellow-400 rounded-2xl"
                    >
                      <RefreshCw size={20} />
                    </Button>
                  </div>
                </div>
                <Button 
                  className="w-full h-14 gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase text-xs tracking-widest rounded-2xl shadow-2xl shadow-yellow-500/20 transition-all active:scale-95" 
                  onClick={handleSave} 
                  disabled={loading}
                >
                  <Save size={20} /> {loading ? "Guardando..." : "Establecer URL"}
                </Button>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 border-sky-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] border-t-4 border-t-sky-500 overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-white font-black">
                  <div className="p-2 bg-sky-500/20 rounded-xl">
                    <Share2 className="text-sky-400" size={24} />
                  </div>
                  QR de Acceso Rápido
                </CardTitle>
                <CardDescription className="text-slate-400 font-bold">Escanea para abrir en dispositivos externos.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center p-10 space-y-10">
                <div className="p-6 bg-white rounded-[3rem] shadow-[0_0_80px_rgba(14,165,233,0.4)] hover:scale-105 transition-transform cursor-pointer border-8 border-sky-500/10">
                  <img 
                    src={qrImageUrl} 
                    alt="QR Code Access" 
                    width={260} 
                    height={260}
                    className="rounded-2xl"
                  />
                </div>
                <div className="w-full max-w-md space-y-6 text-center">
                  <div className="p-5 bg-black/60 rounded-[1.5rem] border border-sky-500/30">
                    <span className="text-xs font-mono truncate block text-sky-400 font-black">{finalUrl}</span>
                  </div>
                  <div className="flex justify-center gap-4">
                    <Button 
                      variant="outline" 
                      className="gap-3 h-14 px-10 border-sky-500/20 text-sky-400 hover:bg-sky-500 hover:text-black rounded-2xl font-black uppercase text-xs" 
                      onClick={copyUrl}
                    >
                      <Copy size={20} /> Copiar Enlace
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="clinica" className="mt-0">
          <Card className="border-pink-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] border-t-4 border-t-pink-600">
            <CardHeader className="bg-pink-500/5 p-10 border-b border-white/5">
              <CardTitle className="text-white font-black text-3xl">Detalles de la Clínica</CardTitle>
              <CardDescription className="text-pink-300 font-black uppercase text-[10px] tracking-widest mt-2">Personaliza la identidad corporativa de Sys360</CardDescription>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-pink-400 tracking-widest ml-1">Nombre Comercial</Label>
                  <Input defaultValue="Sys360 OdontoGestor Nicaragua" className="h-14 bg-black/60 border-pink-500/20 text-white focus:border-pink-500 rounded-2xl px-6 font-bold" />
                </div>
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-pink-400 tracking-widest ml-1">RUC / Registro Fiscal</Label>
                  <Input defaultValue="J031000000XXX" className="h-14 bg-black/60 border-pink-500/20 text-white focus:border-pink-500 rounded-2xl px-6 font-bold" />
                </div>
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-pink-400 tracking-widest ml-1">Teléfono Público</Label>
                  <Input defaultValue="+505 78189040" className="h-14 bg-black/60 border-pink-500/20 text-white focus:border-pink-500 rounded-2xl px-6 font-bold" />
                </div>
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-pink-400 tracking-widest ml-1">Correo Electrónico</Label>
                  <Input defaultValue="soporte@sys360.com" className="h-14 bg-black/60 border-pink-500/20 text-white focus:border-pink-500 rounded-2xl px-6 font-bold" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-black/40 p-10 flex justify-end">
              <Button onClick={handleSave} disabled={loading} className="gap-3 bg-pink-600 hover:bg-pink-500 rounded-2xl px-12 h-14 font-black uppercase text-xs tracking-[0.2em] shadow-2xl shadow-pink-600/30 transition-all">
                <Save size={22} /> Guardar Clínica
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="perfil" className="mt-0">
          <Card className="border-sky-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] border-t-4 border-t-sky-500">
            <CardHeader className="bg-sky-500/5 p-10 border-b border-white/5">
              <CardTitle className="text-white font-black text-3xl">Perfil Profesional</CardTitle>
              <CardDescription className="text-sky-300 font-black uppercase text-[10px] tracking-widest mt-2">Configuración del doctor principal</CardDescription>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
              <div className="flex items-center gap-10">
                <div className="h-40 w-40 bg-gradient-to-br from-sky-400 to-sky-700 rounded-[2.5rem] flex items-center justify-center text-white text-6xl font-black border-4 border-white/20 shadow-2xl relative group overflow-hidden">
                  DR
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Palette size={32} />
                  </div>
                </div>
                <div className="space-y-4">
                  <Button variant="outline" className="h-12 border-sky-500/30 text-sky-400 hover:bg-sky-500 hover:text-black rounded-xl font-black uppercase text-[10px] tracking-widest">Cambiar Foto</Button>
                  <p className="text-[9px] text-slate-500 font-black uppercase tracking-[0.2em]">Formatos: JPG, PNG • Max: 5MB</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-sky-400 tracking-widest ml-1">Nombre Completo</Label>
                  <Input defaultValue="Dr. Sys360 Administrador" className="h-14 bg-black/60 border-sky-500/20 text-white focus:border-sky-500 rounded-2xl px-6 font-bold" />
                </div>
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-sky-400 tracking-widest ml-1">Especialidad</Label>
                  <Input defaultValue="Especialista en Ortodoncia Digital" className="h-14 bg-black/60 border-sky-500/20 text-white focus:border-sky-500 rounded-2xl px-6 font-bold" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-black/40 p-10 flex justify-end">
              <Button onClick={handleSave} disabled={loading} className="gap-3 bg-sky-600 hover:bg-sky-500 text-white rounded-2xl px-12 h-14 font-black uppercase text-xs tracking-[0.2em] shadow-2xl shadow-sky-600/30 transition-all">
                <Save size={22} /> Actualizar Perfil
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="seguridad" className="mt-0">
          <Card className="border-purple-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] border-t-4 border-t-purple-600">
            <CardHeader className="bg-purple-500/5 p-10 border-b border-white/5">
              <CardTitle className="text-white font-black text-3xl">Seguridad de Cuenta</CardTitle>
              <CardDescription className="text-purple-300 font-black uppercase text-[10px] tracking-widest mt-2">Protección de acceso al sistema clínico</CardDescription>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase text-purple-400 tracking-widest ml-1">Contraseña Maestra Actual</Label>
                <Input type="password" placeholder="••••••••" className="h-14 bg-black/60 border-purple-500/20 text-white focus:border-purple-500 rounded-2xl px-6 font-bold" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-purple-400 tracking-widest ml-1">Nueva Clave de Acceso</Label>
                  <Input type="password" placeholder="••••••••" className="h-14 bg-black/60 border-purple-500/20 text-white focus:border-purple-500 rounded-2xl px-6 font-bold" />
                </div>
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase text-purple-400 tracking-widest ml-1">Confirmar Nueva Clave</Label>
                  <Input type="password" placeholder="••••••••" className="h-14 bg-black/60 border-purple-500/20 text-white focus:border-purple-500 rounded-2xl px-6 font-bold" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-black/40 p-10 flex justify-end">
              <Button variant="destructive" className="bg-purple-600 hover:bg-purple-500 rounded-2xl px-12 h-14 font-black uppercase text-xs tracking-[0.2em] shadow-2xl shadow-purple-600/30 transition-all">
                Guardar Nueva Seguridad
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
