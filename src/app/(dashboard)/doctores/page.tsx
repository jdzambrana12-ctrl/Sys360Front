
"use client"

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Stethoscope, 
  MessageCircle, 
  Calendar, 
  Star, 
  ShieldCheck,
  Search,
  UserCheck
} from "lucide-react";
import { Input } from "@/components/ui/input";

const doctors = [
  { id: 1, name: "Dr. Gabriel Castillo", specialty: "Cirugía Maxilofacial", experience: "12 años", status: "Disponible", rating: 5.0 },
  { id: 2, name: "Dra. Elena Méndez", specialty: "Ortodoncia Digital", experience: "8 años", status: "En Consulta", rating: 4.9 },
  { id: 3, name: "Dr. Roberto Solís", specialty: "Endodoncia Avanzada", experience: "15 años", status: "Disponible", rating: 5.0 },
  { id: 4, name: "Dra. Lucía Rivas", specialty: "Odontopediatría", experience: "6 años", status: "Ausente", rating: 4.8 },
];

export default function DoctorsPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Staff Médico</h2>
          <p className="text-sm text-muted-foreground font-medium">Especialistas certificados de Sys360.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar especialista..." className="pl-10 h-11 bg-white/5 border-white/10 rounded-xl" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {doctors.map((doc) => (
          <Card key={doc.id} className="interactive-card border-white/5 bg-slate-900/40 overflow-hidden rounded-2xl">
            <CardHeader className="p-6 bg-white/2">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <Stethoscope size={32} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-[9px] uppercase border-primary/20 text-primary font-bold">
                        {doc.experience} EXP
                      </Badge>
                      <div className="flex items-center text-primary gap-1">
                        <Star size={12} fill="currentColor" />
                        <span className="text-xs font-bold">{doc.rating}</span>
                      </div>
                    </div>
                    <CardTitle className="text-lg font-bold text-white">{doc.name}</CardTitle>
                    <CardDescription className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{doc.specialty}</CardDescription>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-md text-[9px] font-bold uppercase ${
                  doc.status === 'Disponible' ? 'bg-green-500/10 text-green-400' :
                  doc.status === 'En Consulta' ? 'bg-primary/10 text-primary' :
                  'bg-slate-800 text-slate-500'
                }`}>
                  {doc.status}
                </span>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                <ShieldCheck className="text-primary" size={18} />
                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight">Certificación clínica verificada</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Button className="h-11 bg-white/10 hover:bg-white/15 text-white font-bold rounded-xl gap-2">
                  <MessageCircle size={18} />
                  Mensaje
                </Button>
                <Button className="h-11 bg-primary text-primary-foreground font-bold rounded-xl gap-2">
                  <Calendar size={18} />
                  Agendar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
