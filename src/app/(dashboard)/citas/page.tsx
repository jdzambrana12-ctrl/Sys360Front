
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
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Agenda de Citas</h2>
          <p className="text-sm text-muted-foreground font-medium">Control operativo diario y programación de pacientes.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" className="h-11 px-6 rounded-xl border-white/10 text-xs font-bold uppercase tracking-wider">
            <Filter size={18} className="mr-2" />
            Filtros
          </Button>
          <Button className="bg-primary text-primary-foreground font-bold h-11 px-6 rounded-xl shadow-lg shadow-primary/10">
            <Plus size={18} className="mr-2" />
            Agendar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 border-white/5 bg-slate-900/40 p-4 rounded-2xl h-fit">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md w-full"
            locale={es}
          />
          <div className="mt-4 p-4 bg-white/2 rounded-xl border border-white/5">
            <h4 className="text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-2 mb-2">
              <CalendarIcon size={12} /> Resumen Diario
            </h4>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Total Citas</span>
              <span className="font-bold text-white">12</span>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2 border-white/5 bg-slate-900/40 shadow-sm overflow-hidden rounded-2xl">
          <CardHeader className="bg-white/5 border-b border-white/5 p-8 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-bold text-white">Programación del Día</CardTitle>
              <CardDescription className="text-xs font-bold text-primary uppercase mt-1">
                {date?.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><ChevronLeft size={20} /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><ChevronRight size={20} /></Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {appointments.map((app, i) => (
                <div key={i} className="flex gap-4 p-6 hover:bg-white/2 transition-colors">
                  <div className="w-20 text-xs font-bold text-primary bg-primary/5 h-fit px-2 py-1 rounded-md text-center">
                    {app.time}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-white text-sm">{app.patient}</h4>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md uppercase border ${
                        app.status === 'Confirmado' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                        app.status === 'Cancelado' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                        'bg-slate-800 text-slate-400 border-white/5'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[10px] text-muted-foreground">
                       <div className="flex items-center gap-2"><User size={12} className="text-primary/60" /> {app.doctor}</div>
                       <div className="flex items-center gap-2"><Clock size={12} className="text-primary/60" /> {app.treatment}</div>
                       <div className="flex items-center gap-2"><Phone size={12} className="text-primary/60" /> +505 0000-0000</div>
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
