
"use client"

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, User, Shield, Save, QrCode, Share2, Copy, RefreshCw, Globe, ExternalLink, Mail, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ConfigurationPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [appUrl, setAppUrl] = useState("");
  const [customUrl, setCustomUrl] = useState("");
  const [officialEmail, setOfficialEmail] = useState("contacto@sys360.com");
  const [officialPassword, setOfficialPassword] = useState("1274");
  const [showPassword, setShowPassword] = useState(false);
  const [clinicName, setClinicName] = useState("Sys360 OdontoGestor");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      const origin = window.location.origin;
      setAppUrl(origin);
      
      const savedUrl = localStorage.getItem("sys360_custom_url");
      const savedEmail = localStorage.getItem("sys360_official_email");
      const savedPassword = localStorage.getItem("sys360_official_password");
      const savedName = localStorage.getItem("sys360_clinic_name");

      if (savedUrl) setCustomUrl(savedUrl);
      else setCustomUrl(origin);
      
      if (savedEmail) setOfficialEmail(savedEmail.trim().toLowerCase());
      if (savedPassword) setOfficialPassword(savedPassword.trim());
      if (savedName) setClinicName(savedName);
    }
  }, []);

  const handleSave = () => {
    setLoading(true);
    
    // Guardar datos limpios y validados
    const cleanEmail = officialEmail.trim().toLowerCase();
    const cleanPassword = officialPassword.trim();
    
    localStorage.setItem("sys360_custom_url", customUrl.trim());
    localStorage.setItem("sys360_official_email", cleanEmail);
    localStorage.setItem("sys360_official_password", cleanPassword);
    localStorage.setItem("sys360_clinic_name", clinicName.trim());
    
    // Actualizar estado local con datos limpios
    setOfficialEmail(cleanEmail);
    setOfficialPassword(cleanPassword);
    
    setTimeout(() => {
      setLoading(false);
      toast({ 
        title: "Configuración Guardada", 
        description: "Las credenciales maestras y datos institucionales han sido actualizados con éxito." 
      });
    }, 800);
  };

  const openApp = () => {
    const url = customUrl.startsWith('http') ? customUrl : `https://${customUrl}`;
    window.open(url, '_blank');
    toast({
      title: "Abriendo Aplicación",
      description: "Redirigiendo al punto de acceso oficial del ecosistema Sys360..."
    });
  };

  if (!mounted) return null;

  const finalUrl = customUrl || appUrl || 'https://sys360.com';
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(finalUrl)}`;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter uppercase">Gestión del Sistema</h2>
          <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
            <Globe size={16} className="text-primary" />
            Configuración global y enlace directo a la plataforma Sys360.
          </p>
        </div>
        <Button 
          onClick={openApp}
          variant="outline"
          className="h-11 border-primary/20 bg-primary/5 text-primary font-black hover:bg-primary/10 rounded-xl px-6"
        >
          <ExternalLink size={18} className="mr-2" />
          VER APLICACIÓN EN VIVO
        </Button>
      </div>

      <Tabs defaultValue="clinica" className="w-full">
        <TabsList className="flex h-auto p-1 bg-white/5 border border-white/5 rounded-2xl mb-8">
          <TabsTrigger value="clinica" className="flex-1 py-3 rounded-xl font-bold text-xs uppercase tracking-wider data-[state=active]:bg-primary data-[state=active]:text-black transition-all">
            <Building2 size={16} className="mr-2" /> Institución
          </TabsTrigger>
          <TabsTrigger value="compartir" className="flex-1 py-3 rounded-xl font-bold text-xs uppercase tracking-wider data-[state=active]:bg-primary data-[state=active]:text-black transition-all">
            <QrCode size={16} className="mr-2" /> Acceso Directo
          </TabsTrigger>
          <TabsTrigger value="seguridad" className="flex-1 py-3 rounded-xl font-bold text-xs uppercase tracking-wider data-[state=active]:bg-primary data-[state=active]:text-black transition-all">
            <Shield size={16} className="mr-2" /> Seguridad
          </TabsTrigger>
        </TabsList>

        <TabsContent value="clinica">
          <Card className="border-white/5 bg-slate-900/40 rounded-[2rem] overflow-hidden border-t-2 border-t-primary/20 shadow-2xl">
            <CardHeader className="p-8 bg-white/2 border-b border-white/5">
              <CardTitle className="text-lg font-black text-white uppercase tracking-tight">Detalles Institucionales</CardTitle>
              <CardDescription className="text-xs italic">Información para el ecosistema Sys360 Nicaragua.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">Nombre Clínico</Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                  <Input 
                    value={clinicName} 
                    onChange={(e) => setClinicName(e.target.value)}
                    className="h-12 pl-10 bg-black/40 border-white/10 rounded-xl text-sm font-bold focus:border-primary" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">Correo Oficial Maestro</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                  <Input 
                    value={officialEmail} 
                    onChange={(e) => setOfficialEmail(e.target.value)}
                    className="h-12 pl-10 bg-black/40 border-white/10 rounded-xl text-sm font-bold focus:border-primary" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">RUC / Registro</Label>
                <Input defaultValue="J031000000XXX" className="h-12 bg-black/40 border-white/10 rounded-xl text-sm font-bold" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">Teléfono Público</Label>
                <Input defaultValue="+505 78189040" className="h-12 bg-black/40 border-white/10 rounded-xl text-sm font-bold" />
              </div>
            </CardContent>
            <CardFooter className="bg-white/2 p-6 flex justify-end">
              <Button onClick={handleSave} disabled={loading} className="bg-primary hover:bg-primary/90 text-black font-black h-12 px-10 rounded-xl shadow-lg shadow-primary/20">
                <Save size={18} className="mr-2" /> {loading ? "GUARDANDO..." : "GUARDAR CONFIGURACIÓN"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="compartir">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             <Card className="lg:col-span-1 border-white/5 bg-slate-900/40 rounded-[2rem] shadow-xl border-t-2 border-t-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg font-black text-white uppercase flex items-center gap-2">
                    <Globe size={20} className="text-primary" />
                    Punto de Acceso
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">URL Directa App</Label>
                    <div className="flex gap-2">
                      <Input 
                        value={customUrl} 
                        onChange={(e) => setCustomUrl(e.target.value)} 
                        className="h-12 bg-black/40 border-white/10 rounded-xl font-mono text-xs font-bold" 
                      />
                      <Button variant="ghost" size="icon" onClick={() => setCustomUrl(appUrl)} className="h-12 w-12 rounded-xl hover:bg-white/5 text-primary">
                        <RefreshCw size={18} />
                      </Button>
                    </div>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-black font-black h-12 rounded-xl shadow-md" onClick={handleSave}>
                    ESTABLECER ENLACE
                  </Button>
                </CardContent>
             </Card>

             <Card className="lg:col-span-2 border-white/5 bg-slate-900/40 rounded-[2.5rem] overflow-hidden shadow-2xl border-t-2 border-t-primary/20">
                <CardHeader className="bg-white/2 border-b border-white/5">
                   <CardTitle className="text-lg font-black text-white uppercase flex items-center gap-2">
                     <Share2 size={20} className="text-primary" />
                     Acceso Rápido QR
                   </CardTitle>
                </CardHeader>
                <CardContent className="p-10 flex flex-col items-center">
                   <div className="p-6 bg-white rounded-3xl shadow-3xl mb-8 transform hover:scale-105 transition-transform duration-500">
                      <img src={qrImageUrl} alt="QR Access" width={220} height={220} className="rounded-lg" />
                   </div>
                   <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
                      <Button 
                        variant="outline" 
                        onClick={() => {
                          navigator.clipboard.writeText(finalUrl);
                          toast({ title: "Enlace Copiado", description: "El punto de acceso está en tu portapapeles." });
                        }} 
                        className="flex-1 h-12 border-white/10 bg-white/5 hover:bg-white/10 rounded-xl font-black uppercase text-[10px] tracking-widest text-white"
                      >
                        <Copy size={16} className="mr-2" /> COPIAR ENLACE
                      </Button>
                      <Button 
                        onClick={openApp}
                        className="flex-1 h-12 bg-primary hover:bg-primary/90 text-black font-black rounded-xl text-[10px] tracking-widest"
                      >
                        <ExternalLink size={16} className="mr-2" /> PROBAR ENLACE
                      </Button>
                   </div>
                </CardContent>
             </Card>
          </div>
        </TabsContent>

        <TabsContent value="seguridad">
          <Card className="border-white/5 bg-slate-900/40 rounded-[2rem] border-t-2 border-t-primary/20">
            <CardHeader>
              <CardTitle className="text-lg font-black text-white uppercase">Seguridad de Acceso</CardTitle>
              <CardDescription className="text-xs italic">Gestione la contraseña maestra para el correo oficial de la clínica.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">Contraseña del Correo Oficial</Label>
                  <div className="relative">
                    <Shield className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
                    <Input 
                      type={showPassword ? "text" : "password"} 
                      value={officialPassword}
                      onChange={(e) => setOfficialPassword(e.target.value)}
                      className="h-12 pl-10 pr-10 bg-black/40 border-white/10 rounded-xl font-bold" 
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-500 hover:text-primary transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-black font-black h-12 px-10 rounded-xl shadow-lg">
                  ACTUALIZAR SEGURIDAD
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex items-center justify-center gap-4 py-6 opacity-20">
        <div className="h-px bg-white/10 flex-1" />
        <div className="text-[8px] font-black uppercase tracking-[0.5em] text-white">Sys360 Global Protocol Verified v2.9</div>
        <div className="h-px bg-white/10 flex-1" />
      </div>
    </div>
  );
}
