
"use client"

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  Clock,
  QrCode,
  CheckCircle2,
  PlayCircle,
  HelpCircle,
  XCircle,
  UserCheck,
  MessageCircle,
  ArrowUpRight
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
    <div className="space-y-8 animate-in fade-in zoom-in duration-500 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-headline font-bold text-white tracking-tight">Panel de Control</h2>
          <p className="text-secondary font-medium tracking-wide">Estatus operativo Sys360 - {new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}</p>
        </div>
        <Button className="movable-button bg-secondary hover:bg-secondary/90 text-background font-bold gap-2">
          <Calendar size={18} />
          Agendar Nueva Cita
        </Button>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* 1. Citas de Hoy */}
        <Card className="interactive-card border-white/5 bg-slate-900/50 backdrop-blur-xl shadow-xl">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">Citas de Hoy</CardTitle>
              <Calendar className="h-5 w-5 text-secondary" />
            </div>
            <div className="mt-2">
              <span className="text-5xl font-bold text-white">18</span>
              <span className="ml-2 text-xs font-semibold text-slate-500 uppercase">Pacientes</span>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5 mt-2">
            <div className="flex items-center gap-2 p-3 bg-green-500/10 rounded-xl border border-green-500/20">
              <CheckCircle2 size={16} className="text-green-400" />
              <div>
                <p className="font-bold text-white text-sm">10</p>
                <p className="text-[10px] text-green-400/80 font-bold uppercase">Realizadas</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
              <PlayCircle size={16} className="text-blue-400" />
              <div>
                <p className="font-bold text-white text-sm">2</p>
                <p className="text-[10px] text-blue-400/80 font-bold uppercase">En curso</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-amber-500/10 rounded-xl border border-amber-500/20">
              <HelpCircle size={16} className="text-amber-400" />
              <div>
                <p className="font-bold text-white text-sm">4</p>
                <p className="text-[10px] text-amber-400/80 font-bold uppercase">Pendientes</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-red-500/10 rounded-xl border border-red-500/20">
              <XCircle size={16} className="text-red-400" />
              <div>
                <p className="font-bold text-white text-sm">2</p>
                <p className="text-[10px] text-red-400/80 font-bold uppercase">Canceladas</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 2. Ingresos del Día */}
        <Card className="interactive-card border-white/5 bg-slate-900/50 backdrop-blur-xl shadow-xl">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ingresos del Día</CardTitle>
              <TrendingUp className="h-5 w-5 text-secondary" />
            </div>
            <div className="mt-4 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-4xl font-bold text-white">C$ 8,500.00</span>
                <span className="text-[10px] font-black text-secondary bg-secondary/10 px-2 py-1 rounded-md border border-secondary/20">CÓRDOBAS</span>
              </div>
              <div className="pt-4 border-t border-white/5">
                <p className="text-sm font-bold text-green-400 flex items-center gap-2">
                  <ArrowUpRight size={18} /> +15.2% <span className="text-slate-500 font-medium">vs ayer</span>
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-4 bg-white/5 mt-2 rounded-b-2xl">
             <div className="flex justify-between items-center">
               <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Flujo de Caja Real</p>
               <span className="text-xs font-bold text-secondary">Corte: 05:30 PM</span>
             </div>
          </CardContent>
        </Card>

        {/* 3. Usuarios Activos */}
        <Card className="interactive-card border-white/5 bg-slate-900/50 backdrop-blur-xl shadow-xl">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">Equipo Sys360</CardTitle>
              <UserCheck className="h-5 w-5 text-secondary" />
            </div>
            <div className="mt-2">
              <span className="text-5xl font-bold text-white">4</span>
              <span className="ml-2 text-xs font-semibold text-slate-500 uppercase tracking-widest">En Línea</span>
            </div>
          </CardHeader>
          <CardContent className="pt-4 border-t border-white/5 mt-4">
            <div className="flex -space-x-4 overflow-hidden mb-6">
              {[1,2,3,4].map((i) => (
                <div key={i} className="inline-block h-12 w-12 rounded-full ring-4 ring-slate-900 bg-secondary/20 flex items-center justify-center shadow-2xl transition-transform hover:scale-110 cursor-pointer">
                  <Users size={20} className="text-secondary" />
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 font-medium leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5 italic">
              "Dr. Castillo, Dra. Méndez y el equipo de soporte están gestionando el sistema activamente."
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 4. Gráfico y QR */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 interactive-card border-white/5 bg-slate-900/50 backdrop-blur-xl shadow-2xl">
          <CardHeader>
            <CardTitle className="text-xl text-white">Citas de la Semana</CardTitle>
            <CardDescription className="text-slate-400 font-medium">Análisis comparativo de flujo de pacientes.</CardDescription>
          </CardHeader>
          <CardContent className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={appointmentWeeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{backgroundColor: '#0f172a', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'}}
                />
                <Bar dataKey="citas" radius={[8, 8, 0, 0]} barSize={50}>
                  {appointmentWeeklyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 4 ? '#26C6DA' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Acceso Rápido QR */}
        <Card className="interactive-card border-white/5 bg-slate-900/50 backdrop-blur-xl overflow-hidden shadow-2xl border-2 border-secondary/10">
          <CardHeader className="flex flex-row items-center justify-between pb-4 bg-white/5 border-b border-white/5">
            <div>
              <CardTitle className="text-xl text-white">Acceso Móvil</CardTitle>
              <CardDescription className="text-secondary font-bold uppercase text-[10px] tracking-[0.2em]">Escanea y Entra</CardDescription>
            </div>
            <QrCode size={24} className="text-secondary" />
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center pt-8 space-y-6 p-8">
            <div className="p-4 bg-white rounded-3xl shadow-[0_0_50px_rgba(38,198,218,0.3)] hover:rotate-3 transition-transform cursor-pointer" onClick={() => window.open(shareUrl, '_blank')}>
              <img 
                src={qrImageUrl} 
                alt="QR Access" 
                width={160} 
                height={160}
                className="rounded-xl"
              />
            </div>
            <div className="w-full text-center space-y-4">
               <p className="text-[10px] text-slate-500 font-mono truncate px-4 bg-black/40 py-2 rounded-lg border border-white/5">
                {shareUrl}
              </p>
              <Button asChild className="movable-button w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-bold py-5">
                <Link href="/configuracion">Personalizar Enlace</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Area de Contactos */}
      <Card className="interactive-card border-white/10 bg-gradient-to-br from-primary/20 to-slate-900 backdrop-blur-2xl shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <MessageCircle size={150} />
        </div>
        <CardHeader>
          <CardTitle className="text-2xl text-white flex items-center gap-3">
            <div className="p-2 bg-secondary/20 rounded-lg">
              <MessageCircle className="text-secondary" />
            </div>
            Soporte Técnico Especializado
          </CardTitle>
          <CardDescription className="text-slate-400 font-medium">Asistencia inmediata para tu clínica vía WhatsApp.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: "Ingeniería Sys360", number: "+505 81422197", color: "text-blue-400" },
              { label: "Soporte Operativo", number: "+505 85418905", color: "text-secondary" },
              { label: "Atención General", number: "+505 78189040", color: "text-green-400" }
            ].map((contact, idx) => (
              <Button 
                key={idx}
                variant="outline" 
                className="movable-button bg-white/5 border-white/10 hover:bg-white/10 hover:border-secondary/50 justify-between h-auto py-5 px-6 group transition-all"
                onClick={() => openWhatsApp(contact.number)}
              >
                <div className="text-left space-y-1">
                  <p className="text-[10px] uppercase font-black text-slate-500 group-hover:text-secondary tracking-widest transition-colors">{contact.label}</p>
                  <p className="text-lg font-bold text-white">{contact.number}</p>
                </div>
                <div className="p-2 bg-secondary/10 rounded-full group-hover:bg-secondary/20 transition-colors">
                  <MessageCircle className="h-6 w-6 text-secondary" />
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

