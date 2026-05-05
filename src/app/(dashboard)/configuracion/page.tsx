
"use client"

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Building2, User, Bell, Shield, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ConfigurationPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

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

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-headline font-bold text-primary">Configuración del Sistema</h2>
        <p className="text-muted-foreground">Administra la información de la clínica y tus preferencias personales.</p>
      </div>

      <Tabs defaultValue="clinica" className="w-full">
        <TabsList className="grid w-full grid-cols-4 max-w-2xl bg-white border">
          <TabsTrigger value="clinica" className="gap-2"><Building2 size={16} /> Clínica</TabsTrigger>
          <TabsTrigger value="perfil" className="gap-2"><User size={16} /> Mi Perfil</TabsTrigger>
          <TabsTrigger value="notificaciones" className="gap-2"><Bell size={16} /> Notificaciones</TabsTrigger>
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
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Reporte de Cierre Diario</Label>
                  <p className="text-sm text-muted-foreground">Enviar resumen financiero al final del día por email.</p>
                </div>
                <Switch />
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/30 pt-4">
              <Button onClick={handleSave} disabled={loading} className="gap-2 ml-auto">
                <Save size={16} /> Guardar Preferencias
              </Button>
            </CardFooter>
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
                <div className="space-y-2">
                  <Label htmlFor="confPass">Confirmar Nueva Contraseña</Label>
                  <Input id="confPass" type="password" />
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
