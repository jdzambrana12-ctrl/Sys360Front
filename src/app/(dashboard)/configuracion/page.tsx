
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
import Image from "next/image";

export default function ConfigurationPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [appUrl, setAppUrl] = useState("");

  useEffect(() => {
    setAppUrl(window.location.origin);
  }, []);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Configuración Guardada",
        description: "Los cambios han sido aplicados correctamente.",
      });
    }, 1000);
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(appUrl);
    toast({
      title: "URL Copiada",
      description: "El enlace de acceso ha sido copiado al portapapeles.",
    });
  };

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(appUrl)}`;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-headline font-bold text-primary">Configuración del Sistema</h2>
        <p className="text-muted-foreground">Administra la información de la clínica y tus preferencias personales.</p>
      </div>

      <Tabs defaultValue="clinica" className="w-full">
        <TabsList className="grid w-full grid-cols-5 max-w-3xl bg-white border">
          <TabsTrigger value="clinica" className="gap-2"><Building2 size={16} /> Clínica</TabsTrigger>
          <TabsTrigger value="perfil" className="gap-2"><User size={16} /> Perfil</TabsTrigger>
          <TabsTrigger value="compartir" className="gap-2 text-secondary"><QrCode size={16} /> Compartir</TabsTrigger>
          <TabsTrigger value="notificaciones" className="gap-2"><Bell size={16} /> Alertas</TabsTrigger>
          <TabsTrigger value="seguridad" className="gap-2"><Shield size={16} /> Seguridad</TabsTrigger>
        </TabsList>

        <TabsContent value="clinica" className="mt-6">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle>Información de la Clínica</CardTitle>
              <CardDescription>Estos datos aparecerán en tus facturas y comunicaciones.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            <CardFooter className="border-t bg-muted/30 pt-4">
              <Button onClick={handleSave} disabled={loading} className="gap-2 ml-auto">
                <Save size={16} /> {loading ? "Guardando..." : "Guardar Cambios"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="compartir" className="mt-6">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Share2 className="text-secondary" />
                Acceso Rápido QR
              </CardTitle>
              <CardDescription>Escanea este código para que otras personas puedan ver el proyecto desde sus dispositivos.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center p-8 space-y-6">
              <div className="p-4 bg-white rounded-3xl shadow-xl border-4 border-primary/10">
                {appUrl && (
                  <img 
                    src={qrImageUrl} 
                    alt="QR Code Access" 
                    width={200} 
                    height={200}
                    className="rounded-lg"
                  />
                )}
              </div>
              <div className="w-full max-w-md space-y-4">
                <div className="flex items-center gap-2 p-3 bg-accent/30 rounded-xl border border-primary/10">
                  <span className="text-xs font-mono truncate flex-1 text-slate-600">{appUrl}</span>
                  <Button variant="ghost" size="icon" onClick={copyUrl}>
                    <Copy size={16} className="text-primary" />
                  </Button>
                </div>
                <p className="text-center text-sm text-muted-foreground">
                  Cualquier persona con este código o enlace podrá acceder a la plataforma demostrativa de Sys360.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="perfil" className="mt-6">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle>Perfil del Profesional</CardTitle>
              <CardDescription>Gestiona tu información personal y profesional.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-6 mb-6">
                <div className="h-24 w-24 bg-primary/10 rounded-full flex items-center justify-center text-primary text-3xl font-bold border-2 border-primary/20">
                  DR
                </div>
                <div>
                  <Button variant="outline" size="sm">Cambiar Foto</Button>
                  <p className="text-xs text-muted-foreground mt-2">JPG, PNG o GIF. Máx 2MB.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            <CardFooter className="border-t bg-muted/30 pt-4">
              <Button onClick={handleSave} disabled={loading} className="gap-2 ml-auto">
                <Save size={16} /> Guardar Perfil
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notificaciones" className="mt-6">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle>Preferencias de Notificación</CardTitle>
              <CardDescription>Configura cómo quieres recibir alertas del sistema.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Aviso de Próximas Citas</Label>
                  <p className="text-sm text-muted-foreground">Recibe un aviso 15 minutos antes de cada cita.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Alertas de Bajo Inventario</Label>
                  <p className="text-sm text-muted-foreground">Notificar cuando un insumo esté por agotarse.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seguridad" className="mt-6">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle>Seguridad de la Cuenta</CardTitle>
              <CardDescription>Actualiza tu contraseña y configura la seguridad.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currPass">Contraseña Actual</Label>
                <Input id="currPass" type="password" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="newPass">Nueva Contraseña</Label>
                  <Input id="newPass" type="password" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/30 pt-4">
              <Button onClick={handleSave} variant="destructive" className="gap-2 ml-auto">
                Actualizar Seguridad
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
