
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
  Calendar as CalendarIcon,
  Search,
  CheckCircle2,
  XCircle,
  MoreVertical,
  Trash2
} from "lucide-react";
import { es } from "date-fns/locale";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger, 
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { format, isSameDay } from "date-fns";

interface Appointment {
  id: string;
  time: string;
  patient: string;
  treatment: string;
  doctor: string;
  status: 'Confirmado' | 'Pendiente' | 'Cancelado';
  date: string; // ISO string
  phone: string;
}

const initialAppointments: Appointment[] = [
  { id: "1", time: "08:00 AM", patient: "Marta Sánchez", treatment: "Endodoncia", doctor: "Dr. Castillo", status: "Confirmado", date: new Date().toISOString(), phone: "+505 78189040" },
  { id: "2", time: "09:30 AM", patient: "Roberto Flores", treatment: "Consulta General", doctor: "Dra. Méndez", status: "Pendiente", date: new Date().toISOString(), phone: "+505 81422197" },
];

export default function AppointmentsPage() {
  const { toast } = useToast();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [mounted, setMounted] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>("Todos");
  const [isAddOpen, setIsAddOpen] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    patient: "",
    time: "08:00",
    treatment: "",
    doctor: "Dr. Gabriel Castillo",
    phone: "+505 "
  });

  useEffect(() => {
    const saved = localStorage.getItem("sys360_appointments");
    if (saved) {
      try {
        setAppointments(JSON.parse(saved));
      } catch (e) {
        setAppointments(initialAppointments);
      }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("sys360_appointments", JSON.stringify(appointments));
    }
  }, [appointments, mounted]);

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) return;

    const newApp: Appointment = {
      id: Date.now().toString(),
      patient: formData.patient,
      time: formData.time,
      treatment: formData.treatment,
      doctor: formData.doctor,
      status: "Pendiente",
      date: date.toISOString(),
      phone: formData.phone
    };

    setAppointments([...appointments, newApp]);
    setIsAddOpen(false);
    setFormData({ ...formData, patient: "", treatment: "" });
    toast({
      title: "Cita Agendada",
      description: `Cita para ${formData.patient} registrada el ${format(date, 'PPP', { locale: es })}.`,
    });
  };

  const deleteAppointment = (id: string) => {
    setAppointments(appointments.filter(a => a.id !== id));
    toast({
      variant: "destructive",
      title: "Cita Eliminada",
      description: "La programación ha sido removida.",
    });
  };

  const changeStatus = (id: string, status: Appointment['status']) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status } : a));
    toast({
      title: "Estado Actualizado",
      description: `La cita ahora está ${status}.`,
    });
  };

  const filteredByDate = appointments.filter(app => 
    date ? isSameDay(new Date(app.date), date) : true
  );

  const finalFiltered = filteredByDate.filter(app => 
    filterStatus === "Todos" ? true : app.status === filterStatus
  ).sort((a, b) => a.time.localeCompare(b.time));

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter">Agenda Operativa</h2>
          <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
            <CalendarIcon size={14} className="text-primary" />
            Control de flujo de pacientes y disponibilidad médica.
          </p>
        </div>
        <div className="flex gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-11 px-6 rounded-xl border-white/10 text-xs font-bold uppercase tracking-wider hover:bg-white/5">
                <Filter size={18} className="mr-2" />
                {filterStatus}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-slate-950 border-white/10 text-white w-40">
              <DropdownMenuLabel className="text-[10px] uppercase font-black text-muted-foreground">Filtrar por</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/5" />
              <DropdownMenuItem onClick={() => setFilterStatus("Todos")} className="cursor-pointer text-xs font-bold">Todos</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus("Confirmado")} className="cursor-pointer text-xs font-bold text-green-400">Confirmado</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus("Pendiente")} className="cursor-pointer text-xs font-bold text-primary">Pendiente</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterStatus("Cancelado")} className="cursor-pointer text-xs font-bold text-red-400">Cancelado</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-11 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95">
                <Plus size={18} className="mr-2" />
                AGENDAR
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-950 border-white/10 text-white sm:max-w-[500px] rounded-3xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black uppercase tracking-tighter">Nueva Cita</DialogTitle>
                <DialogDescription className="text-muted-foreground italic">Programando para el {date ? format(date, 'PPP', { locale: es }) : '...'} </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddAppointment} className="space-y-4 pt-4">
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Nombre del Paciente</Label>
                  <Input 
                    placeholder="Nombre Completo" 
                    className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary text-sm font-bold" 
                    value={formData.patient}
                    onChange={(e) => setFormData({...formData, patient: e.target.value})}
                    required 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Hora</Label>
                    <Input 
                      type="time"
                      className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary text-sm font-bold" 
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Especialista</Label>
                    <select 
                      className="flex h-12 w-full rounded-xl border border-white/10 bg-slate-900 px-4 text-sm font-bold focus:border-primary outline-none"
                      value={formData.doctor}
                      onChange={(e) => setFormData({...formData, doctor: e.target.value})}
                    >
                      <option value="Dr. Gabriel Castillo">Dr. Gabriel Castillo</option>
                      <option value="Dra. Elena Méndez">Dra. Elena Méndez</option>
                      <option value="Dr. Roberto Solís">Dr. Roberto Solís</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Procedimiento / Tratamiento</Label>
                  <Input 
                    placeholder="Ej. Limpieza, Endodoncia..." 
                    className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary text-sm font-bold" 
                    value={formData.treatment}
                    onChange={(e) => setFormData({...formData, treatment: e.target.value})}
                    required 
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Teléfono de Contacto</Label>
                  <Input 
                    placeholder="+505 0000-0000" 
                    className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary text-sm font-bold" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required 
                  />
                </div>
                <DialogFooter className="pt-4">
                  <Button type="submit" className="w-full bg-primary font-black h-12 rounded-xl text-lg shadow-xl shadow-primary/20">REGISTRAR CITA</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 border-white/5 bg-slate-900/40 p-4 rounded-[2rem] h-fit border-t-2 border-t-primary/30">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md w-full"
            locale={es}
          />
          <div className="mt-4 p-5 bg-white/2 rounded-2xl border border-white/5">
            <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] flex items-center gap-2 mb-3">
              <CalendarIcon size={12} /> Resumen de Selección
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-muted-foreground uppercase">
                <span>Citas del día</span>
                <span className="text-white">{filteredByDate.length}</span>
              </div>
              <div className="flex justify-between text-xs font-bold text-muted-foreground uppercase">
                <span>Total Global</span>
                <span className="text-white">{appointments.length}</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2 border-white/5 bg-slate-900/40 shadow-2xl overflow-hidden rounded-[2.5rem]">
          <CardHeader className="bg-white/2 border-b border-white/5 p-8 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-black text-white uppercase tracking-tight">Programación del Día</CardTitle>
              <CardDescription className="text-[10px] font-black text-primary uppercase mt-1 tracking-widest">
                {date ? format(date, 'EEEE d \'de\' MMMM', { locale: es }) : 'Seleccione una fecha'}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {finalFiltered.length > 0 ? (
                finalFiltered.map((app) => (
                  <div key={app.id} className="flex gap-4 p-8 hover:bg-white/2 transition-colors group">
                    <div className="w-24 text-center">
                      <div className="text-xs font-black text-primary bg-primary/10 h-fit px-3 py-1.5 rounded-xl border border-primary/20 shadow-inner">
                        {app.time}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-black text-white text-lg tracking-tight">{app.patient}</h4>
                          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{app.treatment}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase border shadow-sm ${
                            app.status === 'Confirmado' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                            app.status === 'Cancelado' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                            'bg-primary/10 text-primary border-primary/20'
                          }`}>
                            {app.status}
                          </span>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-white">
                                <MoreVertical size={16} />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-slate-950 border-white/10 text-white w-40">
                              <DropdownMenuLabel className="text-[10px] uppercase font-black text-muted-foreground">Estado</DropdownMenuLabel>
                              <DropdownMenuItem onClick={() => changeStatus(app.id, 'Confirmado')} className="cursor-pointer text-xs font-bold gap-2">
                                <CheckCircle2 size={14} className="text-green-400" /> Confirmar
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => changeStatus(app.id, 'Cancelado')} className="cursor-pointer text-xs font-bold gap-2 text-red-400">
                                <XCircle size={14} /> Cancelar
                              </DropdownMenuItem>
                              <DropdownMenuSeparator className="bg-white/5" />
                              <DropdownMenuItem onClick={() => deleteAppointment(app.id)} className="cursor-pointer text-xs font-bold gap-2 text-slate-400">
                                <Trash2 size={14} /> Eliminar
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px] text-muted-foreground font-bold mt-3">
                         <div className="flex items-center gap-2 bg-white/2 p-2 rounded-lg border border-white/5">
                            <User size={14} className="text-primary/60" /> 
                            {app.doctor}
                          </div>
                         <div className="flex items-center gap-2 bg-white/2 p-2 rounded-lg border border-white/5">
                            <Phone size={14} className="text-primary/60" /> 
                            {app.phone}
                          </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-20 text-center space-y-4">
                  <CalendarIcon size={48} className="mx-auto text-white/10" />
                  <p className="text-sm font-black text-muted-foreground uppercase tracking-widest opacity-30">No hay citas para este día</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
