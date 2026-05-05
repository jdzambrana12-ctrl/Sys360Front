
"use client"

import { useState } from "react";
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
import { Plus, Search, Filter, MoreHorizontal, User } from "lucide-react";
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

  const handleCreatePatient = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Paciente Registrado",
      description: "El expediente odontológico ha sido creado con éxito.",
    });
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Expedientes de Pacientes</h2>
          <p className="text-muted-foreground">Administra la base de datos de tus pacientes y su historial odontológico.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-white font-semibold gap-2">
              <Plus size={18} />
              Nuevo Paciente
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Registrar Nuevo Paciente</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreatePatient} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Nombre Completo</Label>
                <Input placeholder="Ej. Juan Manuel Pérez" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Edad</Label>
                  <Input type="number" placeholder="25" required />
                </div>
                <div className="space-y-2">
                  <Label>Teléfono</Label>
                  <Input placeholder="8888-8888" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Correo Electrónico</Label>
                <Input type="email" placeholder="paciente@ejemplo.com" />
              </div>
              <div className="space-y-2">
                <Label>Antecedentes Odontológicos / Médicos</Label>
                <Input placeholder="Alergias, sensibilidad, ortodoncia previa..." />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancelar</Button>
                <Button type="submit">Crear Expediente</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-md overflow-hidden bg-white">
        <CardHeader className="border-b bg-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar por nombre o ID..." className="pl-10" />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="gap-2">
                <Filter size={16} />
                Filtros
              </Button>
              <Button variant="outline" className="gap-2">
                Exportar
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30">
                <TableHead className="w-[80px]">ID</TableHead>
                <TableHead>Paciente</TableHead>
                <TableHead>Edad</TableHead>
                <TableHead>Última Visita</TableHead>
                <TableHead>Teléfono</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patients.map((patient) => (
                <TableRow key={patient.id} className="hover:bg-accent/20 cursor-pointer">
                  <TableCell className="font-mono text-xs font-bold text-primary">{patient.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 bg-secondary/20 rounded-full flex items-center justify-center text-primary">
                        <User size={16} />
                      </div>
                      <span className="font-semibold">{patient.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{patient.age} años</TableCell>
                  <TableCell>{patient.lastVisit}</TableCell>
                  <TableCell>{patient.phone}</TableCell>
                  <TableCell>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      patient.status === 'Activo' ? 'bg-green-100 text-green-700' :
                      patient.status === 'En Tratamiento' ? 'bg-blue-100 text-blue-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {patient.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal size={18} />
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
