
"use client"

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { 
  Clock, 
  User, 
  Phone, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Filter,
  Calendar as CalendarIcon
} from "lucide-react";
import { es } from "date-fns/locale";

const appointments = [
  { time: "08:00 AM", patient: "Marta Sánchez", treatment: "Endodoncia", doctor: "Dr. Castillo", status: "Confirmado" },
  { time: "09:30 AM", patient: "Roberto Flores", treatment: "Consulta General", doctor: "Dra. Méndez", status: "Pendiente" },
  { time: "11:00 AM", patient: "Lucía Valiente", treatment: "Implante", doctor: "Dr. Castillo", status: "Confirmado" },
  { time: "02:00 PM", patient: "Kevin Duarte", treatment: "Limpieza", doctor: "Dra. Méndez", status: "Cancelado" },
  { time: "03:30 PM", patient: "Silvia Luna", treatment: "Blanqueamiento", doctor: "Dr. Castillo", status: "Confirmado" },
];

export default function AppointmentsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-headline font-bold text-white tracking-tight">Gestión de Citas</h2>
          <p className="text-secondary font-medium tracking-wide">Calendario de atención operativa Sys360.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" className="movable-button border-white/10 text-white hover:bg-white/5 h-12">
            <Filter size={18} className="mr-2" />
            Filtrar Doctor
          </Button>
          <Button className="movable-button bg-primary hover:bg-primary/90 text-black font-bold h-12 gap-2 shadow-lg shadow-primary/20">
            <Plus size={18} />
            Agendar Cita
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 border-white/5 bg-slate-900/50 backdrop-blur-xl shadow-2xl p-4 rounded-3xl h-fit">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md w-full text-white"
            locale={es}
          />
          <div className="mt-6 p-6 bg-primary/5 rounded-2xl border border-primary/10">
            <h4 className="text-xs font-black text-primary flex items-center gap-2 mb-3 uppercase tracking-[0.2em]">
              <CalendarIcon size={14} />
              Resumen del Día
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-xs font-medium">Citas agendadas:</span>
                <span className="font-black text-white text-sm">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-xs font-medium">Espacios libres:</span>
                <span className="font-black text-secondary text-sm">4</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2 border-white/5 bg-slate-900/50 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden">
          <CardHeader className="bg-white/5 p-8 border-b border-white/5">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl text-white font-bold">Agenda Diaria</CardTitle>
                <CardDescription className="text-secondary font-bold uppercase text-[10px] tracking-widest mt-1">
                  {date?.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="text-slate-500 hover:text-white hover:bg-white/5"><ChevronLeft size={24} /></Button>
                <Button variant="ghost" size="icon" className="text-slate-500 hover:text-white hover:bg-white/5"><ChevronRight size={24} /></Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {appointments.map((app, i) => (
                <div key={i} className="group flex gap-6 items-start p-6 hover:bg-white/5 transition-all duration-300">
                  <div className="w-24 shrink-0">
                    <span className="text-xs font-black text-primary bg-primary/10 px-3 py-1.5 rounded-xl border border-primary/20">{app.time}</span>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-lg text-white group-hover:text-primary transition-colors">{app.patient}</h4>
                      <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter ${
                        app.status === 'Confirmado' ? 'bg-green-500/20 text-green-400 border border-green-500/20' :
                        app.status === 'Cancelado' ? 'bg-red-500/20 text-red-400 border border-red-500/20' :
                        'bg-amber-500/20 text-amber-400 border border-amber-500/20'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400 font-medium">
                      <div className="flex items-center gap-2">
                        <User size={14} className="text-secondary" />
                        <span>{app.doctor}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-secondary" />
                        <span>{app.treatment}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone size={14} className="text-secondary" />
                        <span>+505 7818-XXXX</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
