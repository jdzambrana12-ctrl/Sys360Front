
"use client"

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, User, Shield, Save, QrCode, Share2, Copy, RefreshCw, Globe } from "lucide-react";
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
      setCustomUrl(localStorage.getItem("sys360_custom_url") || origin);
    }
  }, []);

  const handleSave = () => {
    setLoading(true);
    localStorage.setItem("sys360_custom_url", customUrl);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Cambios Guardados", description: "Configuración actualizada con éxito." });
    }, 800);
  };

  if (!mounted) return null;

  const finalUrl = customUrl || appUrl || 'https://sys360.com';
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(finalUrl)}`;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Gestión del Sistema</h2>
          <p className="text-sm text-muted-foreground font-medium">Configuración global y personalización institucional.</p>
        </div>
      </div>

      <Tabs defaultValue="clinica" className="w-full">
        <TabsList className="flex h-auto p-1 bg-white/5 border border-white/5 rounded-xl mb-8">
          <TabsTrigger value="clinica" className="flex-1 py-3 rounded-lg font-bold text-xs uppercase tracking-wider data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
            <Building2 size={16} className="mr-2" /> Institución
          </TabsTrigger>
          <TabsTrigger value="compartir" className="flex-1 py-3 rounded-lg font-bold text-xs uppercase tracking-wider data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
            <QrCode size={16} className="mr-2" /> Acceso
          </TabsTrigger>
          <TabsTrigger value="seguridad" className="flex-1 py-3 rounded-lg font-bold text-xs uppercase tracking-wider data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
            <Shield size={16} className="mr-2" /> Seguridad
          </TabsTrigger>
        </TabsList>

        <TabsContent value="clinica">
          <Card className="border-white/5 bg-slate-900/40 rounded-2xl overflow-hidden">
            <CardHeader className="p-8 bg-white/2 border-b border-white/5">
              <CardTitle className="text-lg font-bold text-white">Detalles Institucionales</CardTitle>
              <CardDescription className="text-xs">Información básica para reportes y facturación.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Nombre Clínico</Label>
                <Input defaultValue="Sys360 OdontoGestor" className="h-11 bg-white/5 border-white/10 rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">RUC / Registro</Label>
                <Input defaultValue="J031000000XXX" className="h-11 bg-white/5 border-white/10 rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Teléfono Público</Label>
                <Input defaultValue="+505 78189040" className="h-11 bg-white/5 border-white/10 rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Correo Oficial</Label>
                <Input defaultValue="contacto@sys360.com" className="h-11 bg-white/5 border-white/10 rounded-xl" />
              </div>
            </CardContent>
            <CardFooter className="bg-white/2 p-6 flex justify-end">
              <Button onClick={handleSave} disabled={loading} className="bg-primary font-bold h-11 px-8 rounded-xl">
                <Save size={18} className="mr-2" /> {loading ? "Guardando..." : "Guardar Cambios"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="compartir">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             <Card className="lg:col-span-1 border-white/5 bg-slate-900/40 rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
                    <Globe size={20} className="text-primary" />
                    Punto de Acceso
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-primary uppercase">URL Personalizada</Label>
                    <div className="flex gap-2">
                      <Input value={customUrl} onChange={(e) => setCustomUrl(e.target.value)} className="h-11 bg-white/5 border-white/10 rounded-xl font-mono text-xs" />
                      <Button variant="ghost" size="icon" onClick={() => setCustomUrl(appUrl)} className="h-11 w-11 hover:bg-white/10">
                        <RefreshCw size={18} />
                      </Button>
                    </div>
                  </div>
                  <Button className="w-full bg-primary font-bold h-11 rounded-xl" onClick={handleSave}>Establecer URL</Button>
                </CardContent>
             </Card>

             <Card className="lg:col-span-2 border-white/5 bg-slate-900/40 rounded-2xl overflow-hidden">
                <CardHeader>
                   <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
                     <Share2 size={20} className="text-primary" />
                     Acceso Rápido QR
                   </CardTitle>
                </CardHeader>
                <CardContent className="p-8 flex flex-col items-center">
                   <div className="p-4 bg-white rounded-2xl shadow-xl mb-6">
                      <img src={qrImageUrl} alt="QR Access" width={200} height={200} className="rounded-lg" />
                   </div>
                   <div className="flex gap-3">
                      <Button variant="outline" onClick={() => navigator.clipboard.writeText(finalUrl)} className="h-11 border-white/10 rounded-xl font-bold uppercase text-[10px] tracking-widest px-8">
                        <Copy size={16} className="mr-2" /> Copiar Enlace
                      </Button>
                   </div>
                </CardContent>
             </Card>
          </div>
        </TabsContent>

        <TabsContent value="seguridad">
          <Card className="border-white/5 bg-slate-900/40 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-white">Seguridad de Acceso</CardTitle>
              <CardDescription className="text-xs">Gestione las credenciales de administración.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Nueva Contraseña</Label>
                <Input type="password" placeholder="••••••••" className="h-11 bg-white/5 border-white/10 rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Confirmar Contraseña</Label>
                <Input type="password" placeholder="••••••••" className="h-11 bg-white/5 border-white/10 rounded-xl" />
              </div>
              <Button onClick={handleSave} className="bg-primary font-bold h-11 px-10 rounded-xl">Actualizar Seguridad</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
