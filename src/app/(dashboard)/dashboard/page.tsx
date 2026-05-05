
"use client"

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  AlertCircle,
  Clock,
  CheckCircle2,
  QrCode,
  ExternalLink
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const data = [
  { name: 'Lun', citas: 12 },
  { name: 'Mar', citas: 19 },
  { name: 'Mie', citas: 15 },
  { name: 'Jue', citas: 22 },
  { name: 'Vie', citas: 25 },
  { name: 'Sab', citas: 8 },
];

const revenueData = [
  { name: 'Ene', income: 45000 },
  { name: 'Feb', income: 52000 },
  { name: 'Mar', income: 48000 },
  { name: 'Abr', income: 61000 },
  { name: 'May', income: 59000 },
];

const stats = [
  { title: "Pacientes Totales", value: "1,284", icon: Users, color: "text-blue-600", trend: "+5% este mes" },
  { title: "Citas Hoy", value: "18", icon: Calendar, color: "text-secondary", trend: "3 pendientes" },
  { title: "Ingresos Mensuales", value: "C$ 48,200", icon: TrendingUp, color: "text-green-600", trend: "+12% vs mes anterior" },
  { title: "Bajo Stock", value: "5", icon: AlertCircle, color: "text-red-500", trend: "Requiere atención" },
];

export default function DashboardPage() {
  const [shareUrl, setShareUrl] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const origin = window.location.origin;
    const savedUrl = localStorage.getItem("sys360_custom_url");
    setShareUrl(savedUrl || origin);
  }, []);

  if (!mounted) return null;

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(shareUrl || 'https://sys360.com')}`;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Bienvenido, Dr. Sys360</h2>
          <p className="text-muted-foreground">Resumen general de tu clínica hoy.</p>
        </div>
        <div className="flex items-center gap-4">
          <Card className="flex items-center gap-3 px-4 py-2 bg-white rounded-xl shadow-sm border border-secondary/20 hover:border-secondary transition-colors cursor-pointer group" onClick={() => window.location.href = '/configuracion'}>
            <div className="bg-secondary/10 p-1.5 rounded-lg group-hover:bg-secondary/20">
               <QrCode className="h-5 w-5 text-secondary" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase leading-none mb-1">Acceso Compartido</p>
              <span className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                Ver QR <ExternalLink size={10} />
              </span>
            </div>
          </Card>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border text-sm font-medium">
            <Clock className="h-4 w-4 text-secondary" />
            <span>{new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx} className="border-none shadow-md hover:shadow-lg transition-shadow bg-white overflow-hidden group">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color} group-hover:scale-110 transition-transform`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle>Citas Semanales</CardTitle>
            <CardDescription>Flujo de pacientes durante los últimos 6 días laborales.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="citas" fill="#1F5CAD" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md overflow-hidden bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 bg-slate-50 border-b">
            <div>
              <CardTitle className="text-lg">Acceso Rápido QR</CardTitle>
              <CardDescription>Escanea con otro móvil</CardDescription>
            </div>
            <QrCode size={20} className="text-secondary" />
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center pt-6 space-y-4">
            <div className="p-3 bg-white rounded-xl shadow-inner border hover:scale-105 transition-transform cursor-pointer" onClick={() => window.open(shareUrl, '_blank')}>
              <img 
                src={qrImageUrl} 
                alt="QR Access" 
                width={140} 
                height={140}
                className="rounded-sm"
              />
            </div>
            <p className="text-[10px] text-center text-muted-foreground leading-tight px-4 font-mono truncate w-full">
              {shareUrl}
            </p>
            <Button asChild variant="outline" size="sm" className="w-full text-xs h-9">
              <Link href="/configuracion">Personalizar Acceso</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle>Ingresos Mensuales (C$)</CardTitle>
            <CardDescription>Rendimiento facturado últimos 5 meses.</CardDescription>
          </CardHeader>
          <CardContent className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="income" stroke="#26C6DA" strokeWidth={3} dot={{fill: '#26C6DA', r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-primary text-white">
          <CardHeader>
            <CardTitle className="text-white">Recordatorios Sys360</CardTitle>
            <CardDescription className="text-white/70">Gestión clínica pendiente.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start bg-white/5 p-3 rounded-xl border border-white/10">
                <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                <div>
                  <p className="font-semibold text-sm">Actualizar inventario de resinas</p>
                  <p className="text-xs text-white/60">Quedan solo 2 unidades de Resina A2.</p>
                </div>
              </li>
              <li className="flex gap-3 items-start bg-white/5 p-3 rounded-xl border border-white/10">
                <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                <div>
                  <p className="font-semibold text-sm">Confirmar citas del lunes</p>
                  <p className="text-xs text-white/60">12 pacientes esperan confirmación.</p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
