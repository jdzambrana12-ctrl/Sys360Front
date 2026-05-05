"use client"

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Plus, Search, Filter, MoreHorizontal, User, History, Crown, FileUser } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const initialPatients = [
  { id: "001", name: "Ana María García", age: 34, lastVisit: "12/05/2024", phone: "8888-1234", status: "Activo" },
  { id: "002", name: "Carlos Roberto Ruiz", age: 45, lastVisit: "03/06/2024", phone: "7777-4321", status: "Inactivo" },
  { id: "003", name: "Elena Victoria Torres", age: 29, lastVisit: "28/05/2024", phone: "5555-9876", status: "Activo" },
  { id: "004", name: "Mario José Delgado", age: 52, lastVisit: "15/04/2024", phone: "8282-5678", status: "En Tratamiento" },
];

export default function PatientsPage() {
  const { toast } = useToast();
  const [patients, setPatients] = useState(initialPatients);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCreatePatient = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Expediente Creado",
      description: "El nuevo paciente ha sido registrado en el sistema Sys360.",
    });
    setIsDialogOpen(false);
  };

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-5xl font-headline font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-amber-500 tracking-tight">
            Expedientes Clínicos
          </h2>
          <p className="text-amber-500/80 font-black uppercase text-[10px] tracking-[0.4em] flex items-center gap-2">
            <Crown size={14} className="text-amber-500" />
            Base de Datos VIP • Edición Sys360 Gold
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-purple-600 to-amber-600 hover:from-purple-500 hover:to-amber-500 text-white font-black h-14 px-8 gap-3 shadow-2xl shadow-amber-500/20 transition-all hover:scale-105 rounded-2xl">
              <Plus size={22} />
              Registrar Nuevo Paciente
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-950 border-amber-500/20 text-white sm:max-w-[600px] rounded-[2rem] shadow-3xl">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black text-amber-500 uppercase tracking-tight">Apertura de Expediente</DialogTitle>
              <CardDescription className="text-slate-400 font-bold">Registro centralizado de historial clínico dental.</CardDescription>
            </DialogHeader>
            <form onSubmit={handleCreatePatient} className="space-y-8 pt-6">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-purple-400 tracking-widest ml-1">Nombre Completo del Paciente</Label>
                <Input placeholder="Ej. Francisco Estrada Zelaya" className="h-14 bg-black/60 border-amber-500/20 text-white focus:border-amber-500 rounded-2xl px-6 font-bold" required />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-purple-400 tracking-widest ml-1">Edad Actual</Label>
                  <Input type="number" placeholder="0" className="h-14 bg-black/60 border-amber-500/20 text-white focus:border-amber-500 rounded-2xl px-6 font-bold" required />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-purple-400 tracking-widest ml-1">Contacto Movil</Label>
                  <Input placeholder="+505 8888-0000" className="h-14 bg-black/60 border-amber-500/20 text-white focus:border-amber-500 rounded-2xl px-6 font-bold" required />
                </div>
              </div>
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-purple-400 tracking-widest ml-1">Antecedentes Clínicos Relevantes</Label>
                <Input placeholder="Ej. Hipertensión, alergia a látex, tratamientos previos..." className="h-14 bg-black/60 border-amber-500/20 text-white focus:border-amber-500 rounded-2xl px-6 font-bold" />
              </div>
              <DialogFooter className="pt-6">
                <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)} className="text-slate-500 hover:text-white font-bold">Cerrar</Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-500 text-white font-black flex-1 h-14 rounded-2xl shadow-xl shadow-amber-500/20 uppercase text-xs tracking-widest">Crear Registro Médico</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-amber-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-900/40 to-amber-900/20 border-b border-amber-500/10 p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-4 h-5 w-5 text-amber-500" />
            <Input 
              placeholder="Buscar por nombre o número de expediente..." 
              className="pl-12 h-14 bg-black/60 border-amber-500/20 text-white placeholder:text-slate-600 focus:border-amber-500 rounded-2xl font-bold" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="gap-2 border-amber-500/20 text-amber-500 hover:bg-amber-500 hover:text-black h-14 px-8 rounded-2xl font-black uppercase text-xs">
              <Filter size={18} />
              Filtrar VIP
            </Button>
            <Button variant="outline" className="border-purple-500/20 text-purple-400 hover:bg-purple-500 hover:text-white h-14 px-8 rounded-2xl font-black uppercase text-xs">
              Exportar
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-black/40 border-amber-500/10 hover:bg-black/40">
                <TableHead className="text-[10px] font-black uppercase text-amber-500/60 tracking-widest pl-10 py-8">ID Ref</TableHead>
                <TableHead className="text-[10px] font-black uppercase text-amber-500/60 tracking-widest">Paciente</TableHead>
                <TableHead className="text-[10px] font-black uppercase text-amber-500/60 tracking-widest">Información</TableHead>
                <TableHead className="text-[10px] font-black uppercase text-amber-500/60 tracking-widest">Atención</TableHead>
                <TableHead className="text-[10px] font-black uppercase text-amber-500/60 tracking-widest">Estado</TableHead>
                <TableHead className="text-right text-[10px] font-black uppercase text-amber-500/60 tracking-widest pr-10">Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patients.map((patient) => (
                <TableRow key={patient.id} className="border-amber-500/5 hover:bg-purple-500/5 transition-all group cursor-pointer h-24">
                  <TableCell className="font-mono text-xs font-black text-amber-500/80 pl-10">#{patient.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 bg-gradient-to-br from-purple-600 to-amber-600 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-lg">
                        <User size={22} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-black text-white text-base tracking-tight">{patient.name}</span>
                        <span className="text-[10px] text-amber-500/60 font-black uppercase tracking-widest">Expediente Clínico Digital</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-300 font-bold">{patient.age} años</TableCell>
                  <TableCell className="text-slate-400 text-xs">
                    <div className="flex items-center gap-2 font-bold uppercase tracking-tighter">
                      <History size={14} className="text-purple-500" />
                      {patient.lastVisit}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.1em] border ${
                      patient.status === 'Activo' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.1)]' :
                      patient.status === 'En Tratamiento' ? 'bg-purple-500/10 text-purple-400 border-purple-500/30' :
                      'bg-slate-800/50 text-slate-500 border-slate-700/50'
                    }`}>
                      {patient.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right pr-10">
                    <Button variant="ghost" size="icon" className="h-12 w-12 text-amber-500/40 hover:text-amber-400 hover:bg-amber-500/10 rounded-2xl">
                      <MoreHorizontal size={24} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Footer Informativo Estilo Gold */}
      <div className="flex items-center justify-center gap-4 pt-4 opacity-50">
        <div className="h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent flex-1" />
        <div className="flex items-center gap-2 text-[9px] font-black text-amber-500 uppercase tracking-[0.5em]">
          <FileUser size={14} />
          Protocolo de Seguridad de Datos Paciente Sys360
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent flex-1" />
      </div>
    </div>
  );
}
