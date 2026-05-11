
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
  ChevronRight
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
          <h2 className="text-3xl font-bold text-white tracking-tight">Panel Principal</h2>
          <p className="text-muted-foreground text-sm font-medium">Resumen ejecutivo del centro clínico Sys360.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-11 px-6 shadow-lg shadow-primary/10 rounded-xl">
          <Calendar size={18} className="mr-2" />
          Nueva Cita
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="interactive-card border-white/5 bg-slate-900/40 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Citas Hoy</span>
              <Calendar className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">18</span>
              <span className="text-xs text-muted-foreground">pacientes confirmados</span>
            </div>
          </CardHeader>
          <CardContent className="pt-4 border-t border-white/5 mt-2 flex gap-4">
             <div className="flex items-center gap-2 text-xs text-primary font-semibold">
                <CheckCircle2 size={14} /> 12 Listos
             </div>
             <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <PlayCircle size={14} /> 2 En curso
             </div>
          </CardContent>
        </Card>

        <Card className="interactive-card border-white/5 bg-slate-900/40 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Ingresos Estimados</span>
              <TrendingUp className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">C$ 8,500</span>
              <span className="text-xs text-primary font-bold flex items-center">
                <ArrowUpRight size={14} /> +15%
              </span>
            </div>
          </CardHeader>
          <CardContent className="pt-4 border-t border-white/5 mt-2">
            <div className="text-[10px] text-muted-foreground uppercase font-bold">Estado: Pendiente de Cierre</div>
          </CardContent>
        </Card>

        <Card className="interactive-card border-white/5 bg-slate-900/40 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Personal Activo</span>
              <UserCheck className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2">
              <span className="text-4xl font-bold text-white">4</span>
              <span className="ml-2 text-xs text-muted-foreground font-medium">doctores en línea</span>
            </div>
          </CardHeader>
          <CardContent className="pt-4 border-t border-white/5 mt-2 flex -space-x-2">
            {[1,2,3,4].map((i) => (
              <div key={i} className="h-8 w-8 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-bold">DR</div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-white/5 bg-slate-900/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold text-white">Rendimiento Operativo</CardTitle>
            <CardDescription className="text-xs">Distribución de citas durante la semana actual.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] pt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={appointmentWeeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.02)'}}
                  contentStyle={{backgroundColor: '#0f172a', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)'}}
                />
                <Bar dataKey="citas" radius={[4, 4, 0, 0]} fill="#00b4d8" barSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-white/5 bg-slate-900/40">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-white">Soporte Directo</CardTitle>
            <CardDescription className="text-xs">Asistencia inmediata para el personal.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Soporte Central", num: "+505 78189040" },
              { label: "Área Técnica", num: "+505 81422197" }
            ].map((contact, i) => (
              <Button 
                key={i}
                variant="outline" 
                className="w-full justify-between h-14 rounded-xl border-white/5 bg-white/5 hover:bg-white/10 text-white"
                onClick={() => openWhatsApp(contact.num)}
              >
                <div className="text-left">
                  <p className="text-[10px] text-muted-foreground font-bold uppercase">{contact.label}</p>
                  <p className="text-sm font-bold">{contact.num}</p>
                </div>
                <MessageCircle size={18} className="text-primary" />
              </Button>
            ))}
            <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 mt-4">
               <p className="text-[10px] text-primary font-bold uppercase tracking-widest mb-1">Nota de Sistema</p>
               <p className="text-xs text-muted-foreground leading-relaxed">Todos los módulos están sincronizados y operativos en tiempo real.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
