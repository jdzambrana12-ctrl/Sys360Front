
"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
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
  UserPlus,
  Edit2,
  Trash2,
  MoreVertical,
  Phone
} from "lucide-react";
import { Input } from "@/components/ui/input";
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

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  status: string;
  rating: number;
  phone: string;
}

const initialDoctors: Doctor[] = [
  { id: 1, name: "Dr. Gabriel Castillo", specialty: "Cirugía Maxilofacial", experience: "12 años", status: "Disponible", rating: 5.0, phone: "+505 78189040" },
  { id: 2, name: "Dra. Elena Méndez", specialty: "Ortodoncia Digital", experience: "8 años", status: "En Consulta", rating: 4.9, phone: "+505 81422197" },
  { id: 3, name: "Dr. Roberto Solís", specialty: "Endodoncia Avanzada", experience: "15 años", status: "Disponible", rating: 5.0, phone: "+505 78189040" },
  { id: 4, name: "Dra. Lucía Rivas", specialty: "Odontopediatría", experience: "6 años", status: "Ausente", rating: 4.8, phone: "+505 81422197" },
];

export default function DoctorsPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [mounted, setMounted] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Dialog States
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  
  // Form State
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    specialty: "",
    experience: "",
    status: "Disponible",
    phone: "+505 "
  });

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("sys360_doctors");
    if (saved) {
      try {
        setDoctors(JSON.parse(saved));
      } catch (e) {
        setDoctors(initialDoctors);
      }
    }
    setMounted(true);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("sys360_doctors", JSON.stringify(doctors));
    }
  }, [doctors, mounted]);

  const handleOpenAdd = () => {
    setFormData({ name: "", specialty: "", experience: "", status: "Disponible", phone: "+505 " });
    setIsAddOpen(true);
  };

  const handleOpenEdit = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setFormData({
      name: doctor.name,
      specialty: doctor.specialty,
      experience: doctor.experience.replace(" años", ""),
      status: doctor.status,
      phone: doctor.phone
    });
    setIsEditOpen(true);
  };

  const handleOpenDelete = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsDeleteAlertOpen(true);
  };

  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    const newDoctor: Doctor = {
      id: Date.now(),
      name: formData.name,
      specialty: formData.specialty,
      experience: `${formData.experience} años`,
      status: formData.status,
      rating: 5.0,
      phone: formData.phone
    };
    setDoctors([newDoctor, ...doctors]);
    setIsAddOpen(false);
    toast({
      title: "Especialista Registrado",
      description: `El perfil de ${formData.name} ha sido creado exitosamente.`,
    });
  };

  const handleEditDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor) return;
    
    const updatedDoctors = doctors.map(d => 
      d.id === selectedDoctor.id 
        ? { ...d, name: formData.name, specialty: formData.specialty, experience: `${formData.experience} años`, status: formData.status, phone: formData.phone }
        : d
    );
    
    setDoctors(updatedDoctors);
    setIsEditOpen(false);
    toast({
      title: "Perfil Actualizado",
      description: "Los cambios en el staff médico han sido guardados.",
    });
  };

  const confirmDelete = () => {
    if (!selectedDoctor) return;
    setDoctors(doctors.filter(d => d.id !== selectedDoctor.id));
    setIsDeleteAlertOpen(false);
    toast({
      variant: "destructive",
      title: "Registro Eliminado",
      description: `El especialista ${selectedDoctor.name} ha sido removido del staff.`,
    });
  };

  const handleContactDoctor = (doctor: Doctor) => {
    const cleanNumber = doctor.phone.replace(/\s+/g, '').replace('+', '');
    const message = encodeURIComponent(`Hola ${doctor.name}, te contacto desde el sistema Sys360 para coordinar un caso clínico.`);
    window.open(`https://wa.me/${cleanNumber}?text=${message}`, '_blank');
  };

  const handleScheduleWithDoctor = (doctor: Doctor) => {
    toast({
      title: "Redirigiendo a Agenda",
      description: `Programando cita para el área de ${doctor.specialty}.`,
    });
    router.push("/citas");
  };

  const filteredDoctors = doctors.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter">Staff Médico</h2>
          <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
            <ShieldCheck size={14} className="text-primary" />
            Gestión de especialistas certificados Sys360.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Buscar especialista..." 
              className="pl-10 h-11 bg-white/5 border-white/10 rounded-xl focus:border-primary" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button 
            onClick={handleOpenAdd}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-11 px-8 rounded-xl shadow-lg shadow-primary/20 transition-transform hover:scale-105 active:scale-95"
          >
            <UserPlus size={18} className="mr-2" />
            AÑADIR DOCTOR
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
            <Card key={doc.id} className="interactive-card border-white/5 bg-slate-900/40 overflow-hidden rounded-[2rem] border-t-2 border-t-primary/30">
              <CardHeader className="p-6 bg-white/2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary border border-primary/20 shadow-inner">
                      <Stethoscope size={32} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-[9px] uppercase border-primary/20 text-primary font-black tracking-widest bg-primary/5">
                          {doc.experience.toUpperCase()} EXP
                        </Badge>
                        <div className="flex items-center text-yellow-500 gap-1">
                          <Star size={12} fill="currentColor" />
                          <span className="text-xs font-black">{doc.rating.toFixed(1)}</span>
                        </div>
                      </div>
                      <CardTitle className="text-xl font-black text-white tracking-tight">{doc.name}</CardTitle>
                      <CardDescription className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">{doc.specialty}</CardDescription>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-white">
                        <MoreVertical size={20} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-slate-950 border-white/10 text-white w-40">
                      <DropdownMenuLabel className="text-[10px] uppercase font-black text-muted-foreground">Gestión</DropdownMenuLabel>
                      <DropdownMenuSeparator className="bg-white/5" />
                      <DropdownMenuItem onClick={() => handleOpenEdit(doc)} className="hover:bg-primary/10 cursor-pointer text-xs font-bold gap-2">
                        <Edit2 size={14} className="text-primary" /> Editar Perfil
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleOpenDelete(doc)} className="hover:bg-red-500/10 text-red-400 cursor-pointer text-xs font-bold gap-2">
                        <Trash2 size={14} /> Eliminar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                    doc.status === 'Disponible' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                    doc.status === 'En Consulta' ? 'bg-primary/10 text-primary border border-primary/20' :
                    'bg-slate-800 text-slate-500 border-white/10'
                  }`}>
                    {doc.status}
                  </span>
                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-bold">
                    <ShieldCheck size={14} className="text-primary/60" />
                    VERIFICADO
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Button 
                    onClick={() => handleContactDoctor(doc)}
                    className="h-12 bg-white/5 hover:bg-white/10 text-white font-black rounded-xl gap-2 border border-white/5 transition-all"
                  >
                    <MessageCircle size={18} />
                    CONTACTAR
                  </Button>
                  <Button 
                    onClick={() => handleScheduleWithDoctor(doc)}
                    className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-black rounded-xl gap-2 shadow-lg shadow-primary/20 transition-all"
                  >
                    <Calendar size={18} />
                    AGENDAR
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="col-span-full h-40 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-white/5 rounded-3xl">
            <Stethoscope size={48} className="opacity-10 mb-2" />
            <p className="text-sm font-bold uppercase tracking-widest opacity-50">No se encontraron especialistas</p>
          </div>
        )}
      </div>

      {/* Add Doctor Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="bg-slate-950 border-white/10 text-white sm:max-w-[500px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black uppercase tracking-tighter">Nuevo Especialista</DialogTitle>
            <DialogDescription className="text-muted-foreground italic">Registre un nuevo profesional en el ecosistema Sys360.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddDoctor} className="space-y-4 pt-4">
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Nombre Completo</Label>
              <Input 
                placeholder="Dr/Dra. Nombre Apellido" 
                className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary text-sm font-bold" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Especialidad Clínica</Label>
              <Input 
                placeholder="Ej. Ortodoncia, Cirugía..." 
                className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary text-sm font-bold" 
                value={formData.specialty}
                onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                required 
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">WhatsApp / Contacto</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3.5 h-4 w-4 text-primary" />
                <Input 
                  placeholder="+505 0000-0000" 
                  className="h-12 pl-10 bg-white/5 border-white/10 rounded-xl focus:border-primary text-sm font-bold" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required 
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Años de Exp.</Label>
                <Input 
                  type="number" 
                  placeholder="Ej. 10"
                  className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary text-sm font-bold" 
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  required 
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Estado Operativo</Label>
                <select 
                  className="flex h-12 w-full rounded-xl border border-white/10 bg-slate-900 px-4 text-sm font-bold focus:border-primary outline-none"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Disponible">Disponible</option>
                  <option value="En Consulta">En Consulta</option>
                  <option value="Ausente">Ausente</option>
                </select>
              </div>
            </div>
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-primary font-black h-12 rounded-xl text-lg shadow-xl shadow-primary/20">REGISTRAR EN EL STAFF</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Doctor Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="bg-slate-950 border-white/10 text-white sm:max-w-[500px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black uppercase tracking-tighter">Editar Perfil</DialogTitle>
            <DialogDescription className="text-muted-foreground italic">Actualice la información profesional del especialista.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditDoctor} className="space-y-4 pt-4">
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Nombre Completo</Label>
              <Input 
                className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary text-sm font-bold" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Especialidad</Label>
              <Input 
                className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary text-sm font-bold" 
                value={formData.specialty}
                onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                required 
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">WhatsApp</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3.5 h-4 w-4 text-primary" />
                <Input 
                  className="h-12 pl-10 bg-white/5 border-white/10 rounded-xl focus:border-primary text-sm font-bold" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required 
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Años de Exp.</Label>
                <Input 
                  type="number" 
                  className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary text-sm font-bold" 
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  required 
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Estado</Label>
                <select 
                  className="flex h-12 w-full rounded-xl border border-white/10 bg-slate-900 px-4 text-sm font-bold focus:border-primary outline-none"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Disponible">Disponible</option>
                  <option value="En Consulta">En Consulta</option>
                  <option value="Ausente">Ausente</option>
                </select>
              </div>
            </div>
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-primary font-black h-12 rounded-xl text-lg shadow-xl shadow-primary/20">GUARDAR ACTUALIZACIÓN</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Alert */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent className="bg-slate-950 border-white/10 text-white rounded-[2rem]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-black uppercase tracking-tight">¿Confirmar Baja?</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400 italic">
              Esta acción eliminará de forma permanente el perfil de <span className="text-white font-black">{selectedDoctor?.name}</span> de la base de datos institucional.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="pt-4">
            <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl font-bold">CANCELAR</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700 text-white font-black rounded-xl shadow-lg shadow-red-600/20">ELIMINAR ESPECIALISTA</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="flex items-center justify-center gap-4 py-6 opacity-30">
        <div className="h-px bg-white/10 flex-1" />
        <div className="text-[8px] font-black uppercase tracking-[0.5em] text-white">Sys360 Security Protocol Verified</div>
        <div className="h-px bg-white/10 flex-1" />
      </div>
    </div>
  );
}
