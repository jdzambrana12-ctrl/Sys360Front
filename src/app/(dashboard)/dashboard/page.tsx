
"use client"

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  Clock,
  QrCode,
  ExternalLink,
  CheckCircle2,
  PlayCircle,
  HelpCircle,
  XCircle,
  UserCheck,
  MessageCircle,
  Phone
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const appointmentWeeklyData = [
  { name: 'Lun', citas: 12 },
  { name: 'Mar', citas: 19 },
  { name: 'Mie', citas: 15 },
  { name: 'Jue', citas: 22 },
  { name: 'Vie', citas: 25 },
  { name: 'Sab', citas: 8 },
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

  const openWhatsApp = (number: string) => {
    const cleanNumber = number.replace(/\s+/g, '').replace('+', '');
    window.open(`https://wa.me/${cleanNumber}`, '_blank');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Panel de Control</h2>
          <p className="text-muted-foreground">Estatus operativo de Sys360 - {new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}</p>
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
        </div>
      </div>

      {/* Main Stats Grid - RESTRUCTURED BASED ON USER IMAGE */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* 1. Citas de Hoy (Total + Desglose) */}
        <Card className="border-none shadow-md bg-white overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm font-bold text-slate-500 uppercase tracking-wider">Citas de Hoy</CardTitle>
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div className="mt-2">
              <span className="text-4xl font-bold text-slate-900">18</span>
              <span className="ml-2 text-xs font-medium text-muted-foreground">Total agendadas</span>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4 pt-4 border-t mt-2">
            <div className="flex items-center gap-2 p-2 bg-green-50 rounded-lg">
              <CheckCircle2 size={16} className="text-green-600" />
              <div className="text-xs">
                <p className="font-bold text-green-700">10</p>
                <p className="text-[10px] text-green-600/70 font-medium">Realizadas</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
              <PlayCircle size={16} className="text-blue-600" />
              <div className="text-xs">
                <p className="font-bold text-blue-700">2</p>
                <p className="text-[10px] text-blue-600/70 font-medium">En progreso</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg">
              <HelpCircle size={16} className="text-amber-600" />
              <div className="text-xs">
                <p className="font-bold text-amber-700">4</p>
                <p className="text-[10px] text-amber-600/70 font-medium">Pendientes</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 bg-red-50 rounded-lg">
              <XCircle size={16} className="text-red-600" />
              <div className="text-xs">
                <p className="font-bold text-red-700">2</p>
                <p className="text-[10px] text-red-600/70 font-medium">Canceladas</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 2. Ingresos del Día (Bimoneda + Comparativa) */}
        <Card className="border-none shadow-md bg-white overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm font-bold text-slate-500 uppercase tracking-wider">Ingresos del Día</CardTitle>
              <TrendingUp className="h-5 w-5 text-secondary" />
            </div>
            <div className="mt-4 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold text-slate-900">C$ 8,500.00</span>
                <span className="text-sm font-bold text-secondary bg-secondary/10 px-2 py-1 rounded-md">Córdobas</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-semibold text-slate-500">$ 232.88</span>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md uppercase">Dólares</span>
              </div>
              <div className="pt-2 border-t">
                <p className="text-xs font-medium text-green-600 flex items-center gap-1">
                  <TrendingUp size={14} /> +15% <span className="text-muted-foreground">Vs ingresos del día anterior</span>
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-4 bg-slate-50/50 mt-2">
             <div className="flex justify-between items-center">
               <p className="text-[10px] font-bold text-muted-foreground uppercase">Tasa de cambio aplicada</p>
               <span className="text-xs font-bold text-primary">1 USD = 36.50 C$</span>
             </div>
          </CardContent>
        </Card>

        {/* 3. Usuarios del Equipo Activos */}
        <Card className="border-none shadow-md bg-white overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm font-bold text-slate-500 uppercase tracking-wider">Usuarios Activos</CardTitle>
              <UserCheck className="h-5 w-5 text-green-500" />
            </div>
            <div className="mt-2">
              <span className="text-4xl font-bold text-slate-900">4</span>
              <span className="ml-2 text-xs font-medium text-muted-foreground">Integrantes en línea</span>
            </div>
          </CardHeader>
          <CardContent className="pt-4 border-t mt-4">
            <div className="flex -space-x-3 overflow-hidden mb-4">
              {[1,2,3,4].map((i) => (
                <div key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-white bg-slate-200 flex items-center justify-center shadow-sm">
                  <Users size={18} className="text-slate-500" />
                </div>
              ))}
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-700">En sesión:</p>
              <p className="text-[10px] text-muted-foreground font-medium leading-relaxed">
                Dr. Castillo, Dra. Méndez, Asistente Ana y Recepcionista Juan están gestionando el sistema.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 4. Gráfico de Citas de la Semana */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle className="text-lg">Citas de la semana correspondientes</CardTitle>
            <CardDescription>Gráfico de comparación de la cantidad de citas que hubo en la semana.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={appointmentWeeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="citas" radius={[6, 6, 0, 0]} barSize={45}>
                  {appointmentWeeklyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 4 ? '#26C6DA' : '#1F5CAD'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Acceso Rápido QR */}
        <Card className="border-none shadow-md overflow-hidden bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 bg-slate-50 border-b">
            <div>
              <CardTitle className="text-lg">Acceso Rápido</CardTitle>
              <CardDescription>Escanea para compartir</CardDescription>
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

      {/* Area de Contactos - MULTIPLE NUMBERS WITH WHATSAPP LINKS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8">
        <Card className="border-none shadow-md bg-slate-900 text-white">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <MessageCircle className="text-secondary" />
              Área de Contactos y Soporte
            </CardTitle>
            <CardDescription className="text-white/70">Asistencia directa vía WhatsApp.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Soporte Técnico 1", number: "+505 81422197" },
                { label: "Soporte Técnico 2", number: "+505 85418905" },
                { label: "Atención al Cliente", number: "+505 78189040" }
              ].map((contact, idx) => (
                <Button 
                  key={idx}
                  variant="outline" 
                  className="bg-white/5 border-white/10 hover:bg-secondary/20 hover:text-white justify-between h-auto py-3 px-4 group transition-all"
                  onClick={() => openWhatsApp(contact.number)}
                >
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-bold text-secondary/70">{contact.label}</p>
                    <p className="text-sm font-semibold">{contact.number}</p>
                  </div>
                  <MessageCircle className="h-5 w-5 text-secondary group-hover:scale-110 transition-transform" />
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-primary text-white">
          <CardHeader>
            <CardTitle className="text-white">Recordatorios Pendientes</CardTitle>
            <CardDescription className="text-white/70">Tareas críticas del día.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start bg-white/10 p-3 rounded-xl border border-white/20">
                <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-white">Confirmar citas del lunes</p>
                  <p className="text-xs text-white/60">12 pacientes esperan confirmación vía WhatsApp.</p>
                </div>
              </li>
              <li className="flex gap-3 items-start bg-white/10 p-3 rounded-xl border border-white/20">
                <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-white">Revisar stock de resinas</p>
                  <p className="text-xs text-white/60">Quedan menos de 5 jeringas de Resina A2.</p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
