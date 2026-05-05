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
          <h2 className="text-4xl font-headline font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-purple-500 to-green-500 tracking-tight">
            Panel de Control
          </h2>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em]">Gestión Crítica Sys360 • Modo Alto Contraste</p>
        </div>
        <Button className="movable-button bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white font-black h-12 gap-2 shadow-xl shadow-red-500/20 rounded-xl">
          <Calendar size={18} />
          Agendar Nueva Cita
        </Button>
      </div>

      {/* Main Stats Grid - Morado y Rojo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* 1. Citas de Hoy - Temática Roja */}
        <Card className="interactive-card border-red-500/20 bg-slate-950/60 backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 blur-3xl rounded-full -mr-10 -mt-10 group-hover:bg-red-500/20 transition-all" />
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-[10px] font-black text-red-400 uppercase tracking-[0.2em]">Citas de Hoy</CardTitle>
              <Calendar className="h-5 w-5 text-red-500" />
            </div>
            <div className="mt-2">
              <span className="text-6xl font-black text-white drop-shadow-[0_0_10px_rgba(239,68,68,0.3)]">18</span>
              <span className="ml-3 text-xs font-black text-red-500 uppercase tracking-tighter">Pacientes Hoy</span>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3 pt-6 border-t border-white/5 mt-2">
            <div className="flex items-center gap-2 p-3 bg-green-500/10 rounded-xl border border-green-500/20 group/stat">
              <CheckCircle2 size={16} className="text-green-400" />
              <div>
                <p className="font-black text-white text-sm">10</p>
                <p className="text-[9px] text-green-400 font-black uppercase tracking-tighter">Listos</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
              <PlayCircle size={16} className="text-purple-400" />
              <div>
                <p className="font-black text-white text-sm">2</p>
                <p className="text-[9px] text-purple-400 font-black uppercase tracking-tighter">Activo</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 2. Ingresos - Temática Verde y Morada */}
        <Card className="interactive-card border-purple-500/20 bg-slate-950/60 backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full -mr-10 -mt-10" />
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-[10px] font-black text-purple-400 uppercase tracking-[0.2em]">Ingresos del Día</CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-500" />
            </div>
            <div className="mt-4 space-y-4">
              <div className="flex flex-col">
                <span className="text-4xl font-black text-white drop-shadow-[0_0_10px_rgba(168,85,247,0.3)]">C$ 8,500.00</span>
                <span className="text-[9px] font-black text-green-400 bg-green-500/10 w-fit px-2 py-0.5 rounded-md mt-2 border border-green-500/20 uppercase">Flujo Realizado</span>
              </div>
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <p className="text-xs font-black text-green-400 flex items-center gap-1">
                  <ArrowUpRight size={14} /> +15.2% <span className="text-slate-500 font-bold ml-1">v/ayer</span>
                </p>
                <span className="text-[10px] font-black text-purple-300">ACTUALIZADO</span>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* 3. Usuarios - Temática Verde */}
        <Card className="interactive-card border-green-500/20 bg-slate-950/60 backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 blur-3xl rounded-full -mr-10 -mt-10" />
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-[10px] font-black text-green-400 uppercase tracking-[0.2em]">Equipo en Línea</CardTitle>
              <UserCheck className="h-5 w-5 text-green-500" />
            </div>
            <div className="mt-2">
              <span className="text-6xl font-black text-white drop-shadow-[0_0_10px_rgba(34,197,94,0.3)]">4</span>
              <span className="ml-3 text-xs font-black text-green-500 uppercase">Activos</span>
            </div>
          </CardHeader>
          <CardContent className="pt-6 border-t border-white/5 mt-4">
            <div className="flex -space-x-3 overflow-hidden mb-6">
              {[1,2,3,4].map((i) => (
                <div key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-slate-900 bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer border border-white/10">
                  <Users size={16} className="text-white" />
                </div>
              ))}
            </div>
            <div className="bg-green-500/5 p-3 rounded-xl border border-green-500/20">
              <p className="text-[10px] text-green-300 font-bold leading-relaxed italic uppercase tracking-tighter">
                Sincronización de red establecida • Servidores OK
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 4. Gráfico Semanal - Estilo Morado y Rojo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 interactive-card border-purple-500/20 bg-slate-950/60 backdrop-blur-2xl shadow-2xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-purple-500/10 to-transparent p-8 border-b border-white/5">
            <CardTitle className="text-xl text-white font-black uppercase tracking-tight">Actividad Semanal</CardTitle>
            <CardDescription className="text-purple-300 font-bold uppercase text-[9px] tracking-widest mt-1">Análisis comparativo de flujo de pacientes</CardDescription>
          </CardHeader>
          <CardContent className="h-[320px] pt-8">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={appointmentWeeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#a855f7', fontSize: 10, fontWeight: 900}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#ef4444', fontSize: 10}} />
                <Tooltip 
                  cursor={{fill: 'rgba(168,85,247,0.05)'}}
                  contentStyle={{backgroundColor: '#050505', borderRadius: '16px', border: '1px solid rgba(168,85,247,0.3)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)'}}
                />
                <Bar dataKey="citas" radius={[8, 8, 0, 0]} barSize={50}>
                  {appointmentWeeklyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#a855f7' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Acceso Rápido QR - Estilo Morado */}
        <Card className="interactive-card border-purple-500/30 bg-slate-950/60 backdrop-blur-2xl shadow-2xl overflow-hidden border-2">
          <CardHeader className="flex flex-row items-center justify-between pb-4 bg-purple-500/10 border-b border-purple-500/20">
            <div>
              <CardTitle className="text-xl text-white font-black uppercase">Acceso Móvil</CardTitle>
              <CardDescription className="text-purple-400 font-black uppercase text-[10px] tracking-[0.2em]">Escanea y Entra</CardDescription>
            </div>
            <QrCode size={24} className="text-purple-500" />
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center pt-8 space-y-6 p-8">
            <div className="p-5 bg-white rounded-[2rem] shadow-[0_0_60px_rgba(168,85,247,0.4)] hover:rotate-3 transition-transform cursor-pointer" onClick={() => window.open(shareUrl, '_blank')}>
              <img 
                src={qrImageUrl} 
                alt="QR Access" 
                width={160} 
                height={160}
                className="rounded-2xl"
              />
            </div>
            <div className="w-full text-center space-y-4">
               <p className="text-[9px] text-purple-400 font-black font-mono truncate px-4 bg-black/60 py-2 rounded-xl border border-purple-500/20">
                {shareUrl}
              </p>
              <Button asChild className="movable-button w-full bg-purple-600 hover:bg-purple-500 text-white border-none text-xs font-black py-6 rounded-xl shadow-lg shadow-purple-500/30">
                <Link href="/configuracion">Personalizar Enlace</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Área de Contactos Especializada - Mix Verde/Morado/Rojo */}
      <Card className="interactive-card border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 shadow-3xl overflow-hidden rounded-[2.5rem]">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <MessageCircle size={200} className="text-purple-500" />
        </div>
        <CardHeader className="p-8 pb-4">
          <CardTitle className="text-3xl text-white font-black flex items-center gap-3">
            <div className="p-3 bg-red-500/20 rounded-2xl border border-red-500/30">
              <MessageCircle className="text-red-500" />
            </div>
            Líneas de Emergencia Sys360
          </CardTitle>
          <p className="text-slate-500 font-bold uppercase text-xs tracking-widest mt-2">Soporte Técnico Directo vía WhatsApp • 24/7</p>
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Ingeniería Central", number: "+505 81422197", color: "from-blue-600 to-purple-700", accent: "text-blue-300" },
              { label: "Soporte Operativo", number: "+505 85418905", color: "from-purple-600 to-red-700", accent: "text-purple-300" },
              { label: "Atención General", number: "+505 78189040", color: "from-green-600 to-emerald-800", accent: "text-green-300" }
            ].map((contact, idx) => (
              <Button 
                key={idx}
                variant="outline" 
                className={`movable-button bg-gradient-to-br ${contact.color} border-none hover:scale-[1.03] justify-between h-auto py-6 px-8 group transition-all rounded-3xl shadow-2xl relative overflow-hidden`}
                onClick={() => openWhatsApp(contact.number)}
              >
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="text-left space-y-1 relative z-10">
                  <p className={`text-[10px] uppercase font-black ${contact.accent} tracking-widest opacity-80`}>{contact.label}</p>
                  <p className="text-xl font-black text-white">{contact.number}</p>
                </div>
                <div className="p-3 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors relative z-10">
                  <MessageCircle className="h-7 w-7 text-white" />
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
