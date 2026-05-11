
"use client"

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  CheckCircle2,
  PlayCircle,
  UserCheck,
  MessageCircle,
  ArrowUpRight,
  ChevronRight,
  Plus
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const openWhatsApp = (number: string) => {
    const cleanNumber = number.replace(/\s+/g, '').replace('+', '');
    window.open(`https://wa.me/${cleanNumber}`, '_blank');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter">Panel Principal</h2>
          <p className="text-muted-foreground text-sm font-medium">Análisis operativo en tiempo real.</p>
        </div>
        <Link href="/citas">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-black h-11 px-8 shadow-lg shadow-primary/20 rounded-xl transition-all hover:scale-105 active:scale-95">
            <Plus size={18} className="mr-2" />
            NUEVA CITA
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="interactive-card border-red-500/10 border-t-2 border-t-red-500 shadow-xl">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-red-400 uppercase tracking-[0.2em]">Citas Programadas</span>
              <Calendar className="h-4 w-4 text-red-500" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-5xl font-black text-white">18</span>
              <span className="text-xs text-muted-foreground font-bold">HOY</span>
            </div>
          </CardHeader>
          <CardContent className="pt-4 border-t border-white/5 mt-2 flex gap-4">
             <div className="flex items-center gap-2 text-[10px] text-green-400 font-black uppercase">
                <CheckCircle2 size={14} /> 12 Listos
             </div>
             <div className="flex items-center gap-2 text-[10px] text-primary font-black uppercase">
                <PlayCircle size={14} /> 2 En curso
             </div>
          </CardContent>
        </Card>

        <Card className="interactive-card border-purple-500/10 border-t-2 border-t-purple-500 shadow-xl">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-purple-400 uppercase tracking-[0.2em]">Flujo de Caja</span>
              <TrendingUp className="h-4 w-4 text-purple-500" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-black text-white">C$ 8,500</span>
              <span className="text-xs text-green-400 font-black flex items-center">
                <ArrowUpRight size={14} /> +15%
              </span>
            </div>
          </CardHeader>
          <CardContent className="pt-4 border-t border-white/5 mt-2">
            <div className="text-[10px] text-muted-foreground uppercase font-black">Estado: Operativo Estimado</div>
          </CardContent>
        </Card>

        <Card className="interactive-card border-green-500/10 border-t-2 border-t-green-500 shadow-xl">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-green-400 uppercase tracking-[0.2em]">Recursos Humanos</span>
              <UserCheck className="h-4 w-4 text-green-500" />
            </div>
            <div className="mt-2">
              <span className="text-5xl font-black text-white">4</span>
              <span className="ml-2 text-xs text-muted-foreground font-black uppercase">especialistas activos</span>
            </div>
          </CardHeader>
          <CardContent className="pt-4 border-t border-white/5 mt-2 flex -space-x-3">
            {[1,2,3,4].map((i) => (
              <div key={i} className="h-10 w-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-black text-primary shadow-lg">DR</div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 interactive-card border-white/5">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-black text-white">Desempeño Semanal</CardTitle>
              <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-primary">Citas atendidas vs proyectadas</CardDescription>
            </div>
            <TrendingUp size={24} className="text-primary opacity-20" />
          </CardHeader>
          <CardContent className="h-[350px] pt-8">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={appointmentWeeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 11, fontWeight: 'bold'}} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 11, fontWeight: 'bold'}} 
                />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.02)'}}
                  contentStyle={{
                    backgroundColor: '#0f172a', 
                    borderRadius: '12px', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="citas" radius={[6, 6, 0, 0]} barSize={40}>
                  {appointmentWeeklyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#00b4d8' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="interactive-card border-white/5 flex flex-col">
          <CardHeader>
            <CardTitle className="text-xl font-black text-white">Centro de Comando</CardTitle>
            <CardDescription className="text-[10px] font-bold uppercase text-primary">Atención rápida y soporte</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 flex-1">
            {[
              { label: "Soporte Central", num: "+505 78189040", color: "text-primary" },
              { label: "Gestión Técnica", num: "+505 81422197", color: "text-red-400" }
            ].map((contact, i) => (
              <Button 
                key={i}
                variant="outline" 
                className="w-full justify-between h-16 rounded-2xl border-white/5 bg-white/2 hover:bg-white/10 text-white transition-all hover:scale-[1.02]"
                onClick={() => openWhatsApp(contact.num)}
              >
                <div className="text-left">
                  <p className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">{contact.label}</p>
                  <p className="text-lg font-black">{contact.num}</p>
                </div>
                <MessageCircle size={24} className={contact.color} />
              </Button>
            ))}
            <div className="p-5 bg-primary/5 rounded-2xl border border-primary/10 mt-6 flex-1">
               <p className="text-[10px] text-primary font-black uppercase tracking-[0.2em] mb-2">Nota del Administrador</p>
               <p className="text-xs text-slate-400 leading-relaxed font-medium italic">
                "Todos los módulos de Sys360 están operando bajo protocolos de alta disponibilidad. Sincronización completa con base de datos en la nube."
               </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
