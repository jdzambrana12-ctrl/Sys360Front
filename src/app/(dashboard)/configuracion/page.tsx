
"use client"

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Building2, User, Bell, Shield, Save, QrCode, Share2, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ConfigurationPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [appUrl, setAppUrl] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setAppUrl(window.location.origin);
  }, []);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Configuración Guardada",
        description: "Los cambios han sido aplicados correctamente en Sys360.",
      });
    }, 1000);
  };

  const copyUrl = () => {
    if (!appUrl) return;
    navigator.clipboard.writeText(appUrl);
    toast({
      title: "URL Copiada",
      description: "El enlace de acceso ha sido copiado al portapapeles.",
    });
  };

  if (!mounted) return null;

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(appUrl || 'https://sys360.com')}`;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Configuración del Sistema</h2>
          <p className="text-muted-foreground">Administra la información de la clínica y tus preferencias personales.</p>
        </div>
      </div>

      <Tabs defaultValue="clinica" className="w-full">
        <TabsList className="flex flex-wrap h-auto p-1 bg-white border max-w-4xl">
          <TabsTrigger value="clinica" className="gap-2 px-4 py-2 flex-1"><Building2 size={16} /> Clínica</TabsTrigger>
          <TabsTrigger value="perfil" className="gap-2 px-4 py-2 flex-1"><User size={16} /> Perfil</TabsTrigger>
          <TabsTrigger value="compartir" className="gap-2 px-4 py-2 flex-1 text-secondary font-bold"><QrCode size={16} /> Compartir</TabsTrigger>
          <TabsTrigger value="notificaciones" className="gap-2 px-4 py-2 flex-1"><Bell size={16} /> Alertas</TabsTrigger>
          <TabsTrigger value="seguridad" className="gap-2 px-4 py-2 flex-1"><Shield size={16} /> Seguridad</TabsTrigger>
        </TabsList>

        <TabsContent value="clinica" className="mt-6">
          <Card className="border-none shadow-md bg-white">
            <CardHeader>
              <CardTitle>Información de la Clínica</CardTitle>
              <CardDescription>Estos datos aparecerán en tus facturas (C$) y comunicaciones.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="clinicName">Nombre de la Clínica</Label>
                  <Input id="clinicName" defaultValue="Sys360 OdontoGestor" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clinicRuc">RUC / ID Fiscal</Label>
                  <Input id="clinicRuc" defaultValue="J031000000XXX" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clinicPhone">Teléfono de Contacto</Label>
                  <Input id="clinicPhone" defaultValue="+505 78189040" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clinicEmail">Correo Electrónico</Label>
                  <Input id="clinicEmail" defaultValue="contacto@sys360.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="clinicAddress">Dirección Física</Label>
                <Input id="clinicAddress" defaultValue="Managua, Nicaragua - De los Semáforos 2c al Norte" />
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 pt-4 flex justify-end">
              <Button onClick={handleSave} disabled={loading} className="gap-2">
                <Save size={16} /> {loading ? "Guardando..." : "Guardar Cambios"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="compartir" className="mt-6">
          <Card className="border-none shadow-md bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Share2 className="text-secondary" />
                Acceso Rápido QR
              </CardTitle>
              <CardDescription>Cualquier persona con este código podrá ver el ecosistema digital Sys360.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center p-12 space-y-8">
              <div className="p-6 bg-white rounded-3xl shadow-2xl border-4 border-primary/5">
                <img 
                  src={qrImageUrl} 
                  alt="QR Code Access" 
                  width={220} 
                  height={220}
                  className="rounded-lg"
                />
              </div>
              <div className="w-full max-w-md space-y-4">
                <div className="flex items-center gap-2 p-4 bg-accent/30 rounded-2xl border border-primary/10">
                  <span className="text-xs font-mono truncate flex-1 text-slate-600">{appUrl}</span>
                  <Button variant="ghost" size="icon" onClick={copyUrl} className="hover:bg-primary/10">
                    <Copy size={16} className="text-primary" />
                  </Button>
                </div>
                <p className="text-center text-sm text-muted-foreground px-6 italic">
                  Escanea el código con la cámara de tu celular para abrir este proyecto en tu dispositivo móvil instantáneamente.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="perfil" className="mt-6">
          <Card className="border-none shadow-md bg-white">
            <CardHeader>
              <CardTitle>Perfil del Profesional</CardTitle>
              <CardDescription>Gestiona tu información personal y especialidad clínica.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-8 mb-4">
                <div className="h-28 w-28 bg-primary/10 rounded-full flex items-center justify-center text-primary text-4xl font-bold border-4 border-white shadow-xl">
                  DR
                </div>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="h-9">Cambiar Foto</Button>
                  <p className="text-[10px] text-muted-foreground uppercase font-bold">Máximo 2MB (JPG, PNG)</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="userName">Nombre Completo</Label>
                  <Input id="userName" defaultValue="Dr. Sys360 Admin" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specialty">Especialidad</Label>
                  <Input id="specialty" defaultValue="Odontología General / Ortodoncia" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 pt-4 flex justify-end">
              <Button onClick={handleSave} disabled={loading} className="gap-2">
                <Save size={16} /> Guardar Perfil
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notificaciones" className="mt-6">
          <Card className="border-none shadow-md bg-white">
            <CardHeader>
              <CardTitle>Preferencias de Alertas</CardTitle>
              <CardDescription>Configura las notificaciones automáticas del sistema.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 py-6">
              <div className="flex items-center justify-between p-4 bg-muted/10 rounded-xl">
                <div className="space-y-1">
                  <Label className="text-base font-bold">Aviso de Próximas Citas</Label>
                  <p className="text-xs text-muted-foreground">Recibe un aviso 15 minutos antes de cada cita agendada.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/10 rounded-xl">
                <div className="space-y-1">
                  <Label className="text-base font-bold">Alertas de Bajo Stock</Label>
                  <p className="text-xs text-muted-foreground">Notificar cuando un insumo dental esté por agotarse.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/10 rounded-xl">
                <div className="space-y-1">
                  <Label className="text-base font-bold">Reportes Semanales</Label>
                  <p className="text-xs text-muted-foreground">Enviar resumen de ingresos en C$ al correo los lunes.</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seguridad" className="mt-6">
          <Card className="border-none shadow-md bg-white">
            <CardHeader>
              <CardTitle>Seguridad de la Cuenta</CardTitle>
              <CardDescription>Administra el acceso seguro a tu panel Sys360.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="currPass">Contraseña Actual</Label>
                <Input id="currPass" type="password" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="newPass">Nueva Contraseña</Label>
                  <Input id="newPass" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confPass">Confirmar Contraseña</Label>
                  <Input id="confPass" type="password" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 pt-4 flex justify-end">
              <Button onClick={handleSave} variant="destructive" className="gap-2">
                Actualizar Seguridad
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
