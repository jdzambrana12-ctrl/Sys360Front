
"use client"

import { useState } from "react";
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

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Gestión de Citas</h2>
          <p className="text-muted-foreground">Calendario de atención y agendamiento de pacientes.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" className="gap-2">
            <Filter size={18} />
            Filtrar por Doctor
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-white font-semibold gap-2">
            <Plus size={18} />
            Agendar Cita
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 border-none shadow-md bg-white p-4">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md w-full"
            locale={es}
          />
          <div className="mt-6 p-4 bg-accent/30 rounded-xl border border-primary/10">
            <h4 className="text-sm font-bold text-primary flex items-center gap-2 mb-2">
              <CalendarIcon size={16} />
              Resumen del Día
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Citas agendadas:</span>
                <span className="font-bold">12</span>
              </div>
              <div className="flex justify-between">
                <span>Espacios libres:</span>
                <span className="font-bold text-secondary">4</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2 border-none shadow-md bg-white">
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Agenda Diaria</CardTitle>
                <CardDescription>
                  {date?.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
                </CardDescription>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon"><ChevronLeft size={20} /></Button>
                <Button variant="ghost" size="icon"><ChevronRight size={20} /></Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {appointments.map((app, i) => (
                <div key={i} className="group relative flex gap-6 items-start p-4 rounded-xl border border-transparent hover:border-accent hover:bg-accent/10 transition-all duration-200">
                  <div className="w-20 pt-1">
                    <span className="text-sm font-bold text-primary bg-primary/5 px-2 py-1 rounded-lg">{app.time}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-lg text-slate-800">{app.patient}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        app.status === 'Confirmado' ? 'bg-green-100 text-green-700' :
                        app.status === 'Cancelado' ? 'bg-red-100 text-red-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User size={14} className="text-secondary" />
                        <span>{app.doctor}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} className="text-secondary" />
                        <span>{app.treatment}</span>
                      </div>
                      <div className="flex items-center gap-1">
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
