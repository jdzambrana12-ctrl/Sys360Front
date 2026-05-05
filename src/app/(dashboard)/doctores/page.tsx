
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
  UserRoundCheck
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

  const openWhatsApp = (number: string) => {
    window.open(`https://wa.me/50578189040`, '_blank');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-600 to-yellow-700 tracking-tight uppercase">
            Cuerpo Médico
          </h2>
          <p className="text-amber-500/80 font-black uppercase text-[10px] tracking-[0.4em] flex items-center gap-2">
            <UserRoundCheck size={14} />
            Staff Profesional • Sys360 Gold Edition
          </p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-4 h-5 w-5 text-amber-500" />
          <Input placeholder="Buscar especialista..." className="pl-12 h-14 bg-black/60 border-amber-500/20 text-white font-bold rounded-2xl focus:border-amber-500" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {doctors.map((doc) => (
          <Card key={doc.id} className="interactive-card border-amber-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] overflow-hidden group border-t-4 border-t-amber-500">
            <CardHeader className="p-8 flex flex-row items-start justify-between bg-amber-500/5">
              <div className="flex items-center gap-6">
                <div className="h-20 w-20 bg-gradient-to-br from-amber-400 to-yellow-700 rounded-3xl flex items-center justify-center text-white shadow-2xl group-hover:rotate-6 transition-transform">
                  <Stethoscope size={40} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge className="bg-amber-500 text-black font-black text-[9px] uppercase">{doc.experience}</Badge>
                    <div className="flex items-center text-yellow-400 gap-1">
                      <Star size={12} fill="currentColor" />
                      <span className="text-xs font-black">{doc.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl text-white font-black">{doc.name}</CardTitle>
                  <CardDescription className="text-amber-500 font-bold uppercase text-[10px] tracking-widest">{doc.specialty}</CardDescription>
                </div>
              </div>
              <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border ${
                doc.status === 'Disponible' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                doc.status === 'En Consulta' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                'bg-slate-800 text-slate-500 border-slate-700'
              }`}>
                {doc.status}
              </span>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-amber-500" size={20} />
                  <span className="text-xs text-slate-300 font-bold uppercase tracking-tighter">Certificación Sys360 Verificada</span>
                </div>
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <Button onClick={() => openWhatsApp("")} className="movable-button bg-green-600 hover:bg-green-500 text-white font-black h-14 rounded-2xl gap-3 shadow-xl shadow-green-600/20">
                  <MessageCircle size={20} />
                  Contactar
                </Button>
                <Button className="movable-button bg-amber-600 hover:bg-amber-500 text-white font-black h-14 rounded-2xl gap-3 shadow-xl shadow-amber-600/20">
                  <Calendar size={20} />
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
