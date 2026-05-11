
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
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  User, 
  History, 
  ShieldCheck, 
  Edit2, 
  Trash2,
  UserPlus
} from "lucide-react";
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface Patient {
  id: string;
  name: string;
  age: number;
  lastVisit: string;
  phone: string;
  status: string;
}

const initialPatientsData: Patient[] = [
  { id: "001", name: "Ana María García", age: 34, lastVisit: "12/05/2024", phone: "8888-1234", status: "Activo" },
  { id: "002", name: "Carlos Roberto Ruiz", age: 45, lastVisit: "03/06/2024", phone: "7777-4321", status: "Inactivo" },
  { id: "003", name: "Elena Victoria Torres", age: 29, lastVisit: "28/05/2024", phone: "5555-9876", status: "Activo" },
  { id: "004", name: "Mario José Delgado", age: 52, lastVisit: "15/04/2024", phone: "8282-5678", status: "En Tratamiento" },
];

export default function PatientsPage() {
  const { toast } = useToast();
  const [patients, setPatients] = useState<Patient[]>(initialPatientsData);
  const [mounted, setMounted] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Dialog States
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  
  // Form State
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    status: "Activo"
  });

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("sys360_patients");
    if (saved) {
      try {
        setPatients(JSON.parse(saved));
      } catch (e) {
        setPatients(initialPatientsData);
      }
    }
    setMounted(true);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("sys360_patients", JSON.stringify(patients));
    }
  }, [patients, mounted]);

  const handleOpenAdd = () => {
    setFormData({ name: "", age: "", phone: "", status: "Activo" });
    setIsAddOpen(true);
  };

  const handleOpenEdit = (patient: Patient) => {
    setSelectedPatient(patient);
    setFormData({
      name: patient.name,
      age: patient.age.toString(),
      phone: patient.phone,
      status: patient.status
    });
    setIsEditOpen(true);
  };

  const handleOpenDelete = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsDeleteAlertOpen(true);
  };

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    const newPatient: Patient = {
      id: Math.floor(Math.random() * 1000).toString().padStart(3, '0'),
      name: formData.name,
      age: parseInt(formData.age),
      phone: formData.phone,
      status: formData.status,
      lastVisit: new Date().toLocaleDateString('es-ES')
    };
    setPatients([newPatient, ...patients]);
    setIsAddOpen(false);
    toast({
      title: "Registro Exitoso",
      description: `El paciente ${formData.name} ha sido agregado correctamente.`,
    });
  };

  const handleEditPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;
    
    const updatedPatients = patients.map(p => 
      p.id === selectedPatient.id 
        ? { ...p, name: formData.name, age: parseInt(formData.age), phone: formData.phone, status: formData.status }
        : p
    );
    
    setPatients(updatedPatients);
    setIsEditOpen(false);
    toast({
      title: "Expediente Actualizado",
      description: "Los cambios han sido guardados con éxito.",
    });
  };

  const confirmDelete = () => {
    if (!selectedPatient) return;
    setPatients(patients.filter(p => p.id !== selectedPatient.id));
    setIsDeleteAlertOpen(false);
    toast({
      variant: "destructive",
      title: "Registro Eliminado",
      description: `El expediente de ${selectedPatient.name} ha sido removido.`,
    });
  };

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.includes(searchTerm)
  );

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter">Expedientes Clínicos</h2>
          <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
            <ShieldCheck size={14} className="text-primary" />
            Gestión centralizada de la base de datos de pacientes.
          </p>
        </div>
        <Button 
          onClick={handleOpenAdd}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-11 px-8 rounded-xl shadow-lg shadow-primary/20 movable-button"
        >
          <UserPlus size={18} className="mr-2" />
          NUEVO PACIENTE
        </Button>
      </div>

      <Card className="border-white/5 bg-slate-900/40 shadow-sm overflow-hidden rounded-2xl">
        <CardHeader className="bg-white/5 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 py-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Buscar por nombre o ID..." 
              className="pl-10 h-10 bg-white/5 border-white/10 rounded-lg text-sm focus:border-primary transition-all" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="h-10 px-4 rounded-lg border-white/10 text-xs font-bold uppercase tracking-wider hover:bg-white/5">
            <Filter size={16} className="mr-2" />
            Filtros Avanzados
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
                <TableHead className="text-right text-[10px] font-bold uppercase text-muted-foreground pr-8 h-12">Gestión</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.length > 0 ? (
                filteredPatients.map((patient) => (
                  <TableRow key={patient.id} className="border-white/5 hover:bg-white/5 h-16 transition-colors">
                    <TableCell className="font-mono text-[10px] text-primary/70 pl-8">#{patient.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                          <User size={16} />
                        </div>
                        <span className="font-semibold text-white text-sm">{patient.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {patient.age} años • <span className="text-slate-300">{patient.phone}</span>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <History size={14} className="text-primary/60" />
                        {patient.lastVisit}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                        patient.status === 'Activo' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                        patient.status === 'En Tratamiento' ? 'bg-primary/10 text-primary border border-primary/20' :
                        'bg-slate-800 text-slate-400 border border-white/5'
                      }`}>
                        {patient.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                            <MoreHorizontal size={18} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-slate-950 border-white/10 text-white w-40">
                          <DropdownMenuLabel className="text-[10px] uppercase text-muted-foreground">Opciones</DropdownMenuLabel>
                          <DropdownMenuSeparator className="bg-white/5" />
                          <DropdownMenuItem onClick={() => handleOpenEdit(patient)} className="hover:bg-primary/10 cursor-pointer text-xs font-bold gap-2">
                            <Edit2 size={14} className="text-primary" /> Editar Perfil
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleOpenDelete(patient)} className="hover:bg-red-500/10 text-red-400 cursor-pointer text-xs font-bold gap-2">
                            <Trash2 size={14} /> Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-muted-foreground italic text-sm">
                    No se encontraron expedientes con ese nombre.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Patient Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="bg-slate-950 border-white/10 text-white sm:max-w-[500px] rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Registro de Nuevo Paciente</DialogTitle>
            <DialogDescription className="text-muted-foreground italic">Ingrese los datos para la apertura del expediente clínico.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddPatient} className="space-y-4 pt-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-primary uppercase">Nombre Completo</Label>
              <Input 
                placeholder="Ej. Juan Pérez" 
                className="h-11 bg-white/5 border-white/10 rounded-xl focus:border-primary" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Edad</Label>
                <Input 
                  type="number" 
                  className="h-11 bg-white/5 border-white/10 rounded-xl focus:border-primary" 
                  value={formData.age}
                  onChange={(e) => setFormData({...formData, age: e.target.value})}
                  required 
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Teléfono</Label>
                <Input 
                  placeholder="8888-0000" 
                  className="h-11 bg-white/5 border-white/10 rounded-xl focus:border-primary" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required 
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-primary uppercase">Estado Inicial</Label>
              <select 
                className="flex h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm focus:border-primary outline-none"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
                <option value="En Tratamiento">En Tratamiento</option>
              </select>
            </div>
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-primary font-bold h-11 rounded-xl">CREAR REGISTRO</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Patient Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="bg-slate-950 border-white/10 text-white sm:max-w-[500px] rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Editar Expediente</DialogTitle>
            <DialogDescription className="text-muted-foreground italic">Modifique la información del paciente seleccionado.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditPatient} className="space-y-4 pt-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-primary uppercase">Nombre Completo</Label>
              <Input 
                placeholder="Ej. Juan Pérez" 
                className="h-11 bg-white/5 border-white/10 rounded-xl focus:border-primary" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Edad</Label>
                <Input 
                  type="number" 
                  className="h-11 bg-white/5 border-white/10 rounded-xl focus:border-primary" 
                  value={formData.age}
                  onChange={(e) => setFormData({...formData, age: e.target.value})}
                  required 
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Teléfono</Label>
                <Input 
                  placeholder="8888-0000" 
                  className="h-11 bg-white/5 border-white/10 rounded-xl focus:border-primary" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required 
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-primary uppercase">Estado Operativo</Label>
              <select 
                className="flex h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm focus:border-primary outline-none"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
                <option value="En Tratamiento">En Tratamiento</option>
              </select>
            </div>
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-primary font-bold h-11 rounded-xl">GUARDAR CAMBIOS</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Alert */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent className="bg-slate-950 border-white/10 text-white rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold">¿Confirmar eliminación?</AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground italic">
              Esta acción eliminará de forma permanente el expediente de <span className="text-white font-bold">{selectedPatient?.name}</span>. Esta operación no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="pt-4">
            <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl">Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl">ELIMINAR DEFINITIVAMENTE</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="flex items-center justify-center gap-4 py-4">
        <div className="h-px bg-white/5 flex-1" />
        <div className="flex items-center gap-2 text-[9px] font-bold text-muted-foreground uppercase tracking-widest">
          <ShieldCheck size={12} className="text-primary" />
          Protección de datos conforme a protocolos clínicos Sys360
        </div>
        <div className="h-px bg-white/5 flex-1" />
      </div>
    </div>
  );
}
