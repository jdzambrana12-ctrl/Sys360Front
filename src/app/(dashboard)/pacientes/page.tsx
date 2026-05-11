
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
import { Plus, Search, Filter, MoreHorizontal, User, History, ShieldCheck } from "lucide-react";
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
      description: "El nuevo paciente ha sido registrado con éxito.",
    });
    setIsDialogOpen(false);
  };

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Expedientes Clínicos</h2>
          <p className="text-sm text-muted-foreground font-medium">Gestión y administración de la base de datos de pacientes.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-11 px-6 rounded-xl shadow-lg shadow-primary/10">
              <Plus size={20} className="mr-2" />
              Registrar Paciente
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-950 border-white/10 text-white sm:max-w-[500px] rounded-2xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Apertura de Expediente</DialogTitle>
              <CardDescription className="text-muted-foreground italic">Ingrese los datos básicos del nuevo paciente.</CardDescription>
            </DialogHeader>
            <form onSubmit={handleCreatePatient} className="space-y-4 pt-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Nombre Completo</Label>
                <Input placeholder="Ej. Juan Pérez" className="h-11 bg-white/5 border-white/10 rounded-xl" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-primary uppercase">Edad</Label>
                  <Input type="number" className="h-11 bg-white/5 border-white/10 rounded-xl" required />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-primary uppercase">Teléfono</Label>
                  <Input placeholder="8888-0000" className="h-11 bg-white/5 border-white/10 rounded-xl" required />
                </div>
              </div>
              <DialogFooter className="pt-4">
                <Button type="submit" className="w-full bg-primary font-bold h-11 rounded-xl">Crear Registro</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-white/5 bg-slate-900/40 shadow-sm overflow-hidden">
        <CardHeader className="bg-white/5 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 py-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Buscar por nombre..." 
              className="pl-10 h-10 bg-white/5 border-white/10 rounded-lg text-sm" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="h-10 px-4 rounded-lg border-white/10 text-xs font-bold uppercase tracking-wider">
            <Filter size={16} className="mr-2" />
            Filtrar
          </Button>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-white/2 hover:bg-white/2 border-white/5">
                <TableHead className="text-[10px] font-bold uppercase text-muted-foreground pl-8 h-12">ID</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-muted-foreground h-12">Paciente</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-muted-foreground h-12">Detalles</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-muted-foreground h-12">Última Visita</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-muted-foreground h-12">Estado</TableHead>
                <TableHead className="text-right text-[10px] font-bold uppercase text-muted-foreground pr-8 h-12">Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patients.map((patient) => (
                <TableRow key={patient.id} className="border-white/5 hover:bg-white/5 h-16 transition-colors">
                  <TableCell className="font-mono text-[10px] text-muted-foreground pl-8">#{patient.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        <User size={16} />
                      </div>
                      <span className="font-semibold text-white text-sm">{patient.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{patient.age} años • {patient.phone}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <History size={14} className="text-primary/60" />
                      {patient.lastVisit}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                      patient.status === 'Activo' ? 'bg-green-500/10 text-green-400' :
                      patient.status === 'En Tratamiento' ? 'bg-primary/10 text-primary' :
                      'bg-slate-800 text-slate-400'
                    }`}>
                      {patient.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                      <MoreHorizontal size={18} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="flex items-center justify-center gap-4 py-4">
        <div className="h-px bg-white/5 flex-1" />
        <div className="flex items-center gap-2 text-[9px] font-bold text-muted-foreground uppercase tracking-widest">
          <ShieldCheck size={12} className="text-primary" />
          Protección de datos conforme a protocolos clínicos
        </div>
        <div className="h-px bg-white/5 flex-1" />
      </div>
    </div>
  );
}
