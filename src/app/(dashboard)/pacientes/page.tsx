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
import { Plus, Search, Filter, MoreHorizontal, User, History } from "lucide-react";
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
          <h2 className="text-4xl font-headline font-bold text-white tracking-tight">Expedientes Odontológicos</h2>
          <p className="text-secondary font-medium tracking-wide">Base de datos centralizada de pacientes</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-black font-bold h-12 gap-2 shadow-lg shadow-primary/20 transition-all hover:scale-105">
              <Plus size={20} />
              Registrar Paciente
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-white/10 text-white sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Nuevo Expediente</DialogTitle>
              <CardDescription className="text-slate-400">Completa los datos del paciente para su registro clínico.</CardDescription>
            </DialogHeader>
            <form onSubmit={handleCreatePatient} className="space-y-6 pt-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Nombre Completo</Label>
                <Input placeholder="Ej. Juan Pérez Estrada" className="bg-white/5 border-white/10 text-white" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Edad</Label>
                  <Input type="number" placeholder="0" className="bg-white/5 border-white/10 text-white" required />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Teléfono Movil</Label>
                  <Input placeholder="+505 0000-0000" className="bg-white/5 border-white/10 text-white" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Alergias o Antecedentes</Label>
                <Input placeholder="Ej. Sensibilidad dental, alérgico a la penicilina..." className="bg-white/5 border-white/10 text-white" />
              </div>
              <DialogFooter className="pt-4">
                <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)} className="text-slate-400 hover:text-white">Cancelar</Button>
                <Button type="submit" className="bg-primary text-black font-bold flex-1">Abrir Expediente</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-white/5 bg-slate-900/50 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden">
        <CardHeader className="bg-white/5 border-b border-white/5 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
            <Input 
              placeholder="Buscar por nombre o ID..." 
              className="pl-10 h-11 bg-white/5 border-white/10 text-white placeholder:text-slate-600 focus:border-primary" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2 border-white/10 text-white hover:bg-white/5 h-11">
              <Filter size={16} />
              Filtros Avanzados
            </Button>
            <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 h-11">
              Exportar Lista
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-white/5 border-white/10 hover:bg-white/5">
                <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest pl-8">Ref ID</TableHead>
                <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Paciente</TableHead>
                <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Edad</TableHead>
                <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Última Atención</TableHead>
                <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Estado Clínico</TableHead>
                <TableHead className="text-right text-[10px] font-black uppercase text-slate-500 tracking-widest pr-8">Operaciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patients.map((patient) => (
                <TableRow key={patient.id} className="border-white/5 hover:bg-white/5 transition-colors group cursor-pointer">
                  <TableCell className="font-mono text-xs font-bold text-primary pl-8">{patient.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform border border-primary/20">
                        <User size={18} />
                      </div>
                      <span className="font-bold text-white text-sm">{patient.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-300">{patient.age} años</TableCell>
                  <TableCell className="text-slate-400 text-xs">
                    <div className="flex items-center gap-2">
                      <History size={12} className="text-slate-500" />
                      {patient.lastVisit}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      patient.status === 'Activo' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                      patient.status === 'En Tratamiento' ? 'bg-primary/20 text-primary border border-primary/30' :
                      'bg-slate-700/50 text-slate-400 border border-slate-600/30'
                    }`}>
                      {patient.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-500 hover:text-white hover:bg-white/5">
                      <MoreHorizontal size={20} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
