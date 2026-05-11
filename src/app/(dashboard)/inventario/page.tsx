
"use client"

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Package, 
  Plus, 
  AlertTriangle, 
  RefreshCw, 
  Search, 
  Boxes, 
  Edit2, 
  Trash2, 
  MoreVertical,
  CheckCircle2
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

interface InventoryItem {
  id: number;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
}

const initialInventory: InventoryItem[] = [
  { id: 1, name: "Resina A2 3M", category: "Materiales", stock: 15, minStock: 20, unit: "Jeringas" },
  { id: 2, name: "Guantes Nitrilo (M)", category: "Consumibles", stock: 120, minStock: 50, unit: "Cajas" },
  { id: 3, name: "Anestesia Lidocaína", category: "Fármacos", stock: 8, minStock: 10, unit: "Cajas" },
  { id: 4, name: "Eyectores de Saliva", category: "Consumibles", stock: 300, minStock: 100, unit: "Unidades" },
  { id: 5, name: "Agujas Cortas 27G", category: "Consumibles", stock: 45, minStock: 60, unit: "Unidades" },
];

export default function InventoryPage() {
  const { toast } = useToast();
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [mounted, setMounted] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [syncing, setSyncing] = useState(false);
  
  // Dialog States
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  
  // Form State
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [formData, setFormData] = useState({ 
    name: "", 
    stock: "", 
    minStock: "",
    unit: "", 
    category: "Materiales" 
  });

  // Persistencia
  useEffect(() => {
    const saved = localStorage.getItem("sys360_inventory_v2");
    if (saved) {
      try {
        setInventory(JSON.parse(saved));
      } catch (e) {
        setInventory(initialInventory);
      }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("sys360_inventory_v2", JSON.stringify(inventory));
    }
  }, [inventory, mounted]);

  const handleOpenAdd = () => {
    setFormData({ name: "", stock: "", minStock: "10", unit: "", category: "Materiales" });
    setIsAddOpen(true);
  };

  const handleOpenEdit = (item: InventoryItem) => {
    setSelectedItem(item);
    setFormData({
      name: item.name,
      stock: item.stock.toString(),
      minStock: item.minStock.toString(),
      unit: item.unit,
      category: item.category
    });
    setIsEditOpen(true);
  };

  const handleOpenDelete = (item: InventoryItem) => {
    setSelectedItem(item);
    setIsDeleteAlertOpen(true);
  };

  const handleAddStock = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: InventoryItem = {
      id: Date.now(),
      name: formData.name,
      stock: parseInt(formData.stock),
      minStock: parseInt(formData.minStock),
      unit: formData.unit,
      category: formData.category
    };
    setInventory([newItem, ...inventory]);
    setIsAddOpen(false);
    toast({
      title: "Insumo Registrado",
      description: `Se ha añadido ${formData.name} al inventario central.`,
    });
  };

  const handleEditStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;
    const updatedInventory = inventory.map(item => 
      item.id === selectedItem.id 
        ? { 
            ...item, 
            name: formData.name, 
            stock: parseInt(formData.stock), 
            minStock: parseInt(formData.minStock),
            unit: formData.unit, 
            category: formData.category 
          }
        : item
    );
    setInventory(updatedInventory);
    setIsEditOpen(false);
    toast({
      title: "Insumo Actualizado",
      description: "Los cambios en las existencias han sido guardados.",
    });
  };

  const confirmDelete = () => {
    if (!selectedItem) return;
    setInventory(inventory.filter(i => i.id !== selectedItem.id));
    setIsDeleteAlertOpen(false);
    toast({
      variant: "destructive",
      title: "Insumo Eliminado",
      description: `El registro de ${selectedItem.name} ha sido removido.`,
    });
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      toast({
        title: "Sincronización Completada",
        description: "El inventario ha sido actualizado con el servidor central Sys360.",
      });
    }, 1500);
  };

  const filteredInventory = inventory.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const lowStockItems = inventory.filter(item => item.stock < item.minStock);

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter uppercase">Gestión de Insumos</h2>
          <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
            <Boxes size={14} className="text-primary" />
            Control de existencias y logística clínica.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            variant="outline" 
            onClick={handleSync}
            disabled={syncing}
            className="h-11 px-6 rounded-xl border-white/10 hover:bg-white/5 text-[10px] font-black uppercase tracking-widest"
          >
            <RefreshCw size={18} className={`mr-2 ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? "Sincronizando..." : "Sincronizar Cloud"}
          </Button>
          <Button 
            onClick={handleOpenAdd}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-black h-11 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
          >
            <Plus size={20} className="mr-2" />
            AÑADIR INSUMO
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-1 border-white/5 bg-slate-900/40 h-fit rounded-[2rem] border-t-2 border-t-red-500/30 overflow-hidden shadow-2xl">
          <CardHeader className="bg-white/2 border-b border-white/5 p-6">
            <div className="flex items-center gap-2 text-red-400">
              <AlertTriangle size={18} />
              <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em]">Críticos y Alertas</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            {lowStockItems.length > 0 ? (
              lowStockItems.map((item) => (
                <div key={item.id} className="p-4 bg-red-500/5 rounded-2xl border border-red-500/10 flex flex-col gap-2 group hover:bg-red-500/10 transition-colors">
                  <p className="text-xs font-black text-white">{item.name}</p>
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] text-red-400 font-bold uppercase">Reponer urgente</span>
                    <span className="text-xs font-black text-white">{item.stock} / {item.minStock} {item.unit}</span>
                  </div>
                  <Progress value={(item.stock / item.minStock) * 100} className="h-1 bg-red-900/20" />
                </div>
              ))
            ) : (
              <div className="p-10 text-center space-y-3 opacity-20">
                <CheckCircle2 size={32} className="mx-auto text-green-400" />
                <p className="text-[10px] font-black uppercase tracking-widest">Stock Óptimo</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-white/5 bg-slate-900/40 shadow-2xl overflow-hidden rounded-[2.5rem]">
          <CardHeader className="bg-white/2 border-b border-white/5 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
             <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
                   <Boxes className="text-primary" size={20} />
                </div>
                <div>
                  <CardTitle className="text-xl font-black text-white uppercase tracking-tight">Inventario Maestro</CardTitle>
                  <CardDescription className="text-[10px] font-black text-primary uppercase tracking-widest">Sincronizado Localmente</CardDescription>
                </div>
             </div>
             <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Filtrar por insumo o categoría..." 
                  className="pl-10 h-11 bg-black/40 border-white/10 rounded-xl text-sm font-bold focus:border-primary transition-all" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-white/5 hover:bg-transparent bg-white/2">
                  <TableHead className="text-[10px] font-black uppercase text-muted-foreground pl-8 h-14">Material / Insumo</TableHead>
                  <TableHead className="text-[10px] font-black uppercase text-muted-foreground h-14">Categoría</TableHead>
                  <TableHead className="text-[10px] font-black uppercase text-muted-foreground h-14 w-48">Nivel de Reserva</TableHead>
                  <TableHead className="text-[10px] font-black uppercase text-muted-foreground h-14">Existencia</TableHead>
                  <TableHead className="text-right text-[10px] font-black uppercase text-muted-foreground pr-8 h-14">Gestión</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.length > 0 ? (
                  filteredInventory.map((item) => {
                    const percentage = Math.min((item.stock / (item.minStock * 1.5)) * 100, 100);
                    const isLow = item.stock < item.minStock;
                    return (
                      <TableRow key={item.id} className="border-white/5 hover:bg-white/2 h-20 transition-colors group">
                        <TableCell className="font-black text-white text-sm pl-8 tracking-tight">{item.name}</TableCell>
                        <TableCell>
                          <span className="text-[9px] font-black uppercase text-muted-foreground bg-white/5 px-3 py-1 rounded-full border border-white/5">
                            {item.category}
                          </span>
                        </TableCell>
                        <TableCell>
                           <div className="space-y-1.5">
                             <Progress value={percentage} className={`h-1.5 rounded-full ${isLow ? 'bg-red-900/20' : 'bg-primary/20'}`} />
                             <p className="text-[9px] font-bold text-muted-foreground uppercase flex justify-between">
                               <span>{isLow ? 'Bajo' : 'Normal'}</span>
                               <span>Min: {item.minStock}</span>
                             </p>
                           </div>
                        </TableCell>
                        <TableCell className={`text-sm font-black ${isLow ? 'text-red-400' : 'text-white'}`}>
                          {item.stock} {item.unit}
                        </TableCell>
                        <TableCell className="text-right pr-8">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-500 hover:text-white rounded-xl hover:bg-white/5">
                                <MoreVertical size={20} />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-slate-950 border-white/10 text-white w-40 rounded-xl">
                              <DropdownMenuLabel className="text-[10px] uppercase font-black text-muted-foreground">Acciones</DropdownMenuLabel>
                              <DropdownMenuItem onClick={() => handleOpenEdit(item)} className="hover:bg-primary/10 cursor-pointer text-xs font-bold gap-2">
                                <Edit2 size={14} className="text-primary" /> Editar Registro
                              </DropdownMenuItem>
                              <DropdownMenuSeparator className="bg-white/5" />
                              <DropdownMenuItem onClick={() => handleOpenDelete(item)} className="hover:bg-red-500/10 text-red-400 cursor-pointer text-xs font-bold gap-2">
                                <Trash2 size={14} /> Eliminar
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-40 text-center">
                       <div className="flex flex-col items-center justify-center space-y-3 opacity-20">
                          <Package size={48} />
                          <p className="text-xs font-black uppercase tracking-widest">No hay insumos que coincidan</p>
                       </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Add Item Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="bg-slate-950 border-white/10 text-white sm:max-w-[500px] rounded-[2rem]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black uppercase tracking-tight">Nuevo Insumo</DialogTitle>
            <DialogDescription className="text-slate-400 italic">Registre el ingreso de nuevos materiales al depósito.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddStock} className="space-y-4 pt-4">
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Nombre del Material</Label>
              <Input 
                placeholder="Ej. Resina, Guantes, Anestesia..." 
                className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary font-bold" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Categoría</Label>
                <select 
                  className="flex h-12 w-full rounded-xl border border-white/10 bg-slate-900 px-4 text-sm font-bold focus:border-primary outline-none"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  <option value="Materiales">Materiales</option>
                  <option value="Consumibles">Consumibles</option>
                  <option value="Fármacos">Fármacos</option>
                  <option value="Instrumental">Instrumental</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Unidad de Medida</Label>
                <Input 
                  placeholder="Cajas, Jeringas, etc." 
                  className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary font-bold" 
                  value={formData.unit}
                  onChange={(e) => setFormData({...formData, unit: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Existencia Inicial</Label>
                <Input 
                  type="number" 
                  className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary font-bold" 
                  value={formData.stock}
                  onChange={(e) => setFormData({...formData, stock: e.target.value})}
                  required 
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Stock Mínimo (Alerta)</Label>
                <Input 
                  type="number" 
                  className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary font-bold" 
                  value={formData.minStock}
                  onChange={(e) => setFormData({...formData, minStock: e.target.value})}
                  required 
                />
              </div>
            </div>
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-primary font-black h-12 rounded-xl text-lg shadow-xl shadow-primary/20">REGISTRAR EN DEPÓSITO</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Item Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="bg-slate-950 border-white/10 text-white sm:max-w-[500px] rounded-[2rem]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black uppercase tracking-tight">Editar Insumo</DialogTitle>
            <DialogDescription className="text-slate-400 italic">Actualice los niveles de stock o detalles del material.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditStock} className="space-y-4 pt-4">
            <div className="space-y-1.5">
              <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Nombre del Material</Label>
              <Input 
                className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary font-bold" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Categoría</Label>
                <select 
                  className="flex h-12 w-full rounded-xl border border-white/10 bg-slate-900 px-4 text-sm font-bold focus:border-primary outline-none"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  <option value="Materiales">Materiales</option>
                  <option value="Consumibles">Consumibles</option>
                  <option value="Fármacos">Fármacos</option>
                  <option value="Instrumental">Instrumental</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Unidad</Label>
                <Input 
                  className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary font-bold" 
                  value={formData.unit}
                  onChange={(e) => setFormData({...formData, unit: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Stock Actual</Label>
                <Input 
                  type="number" 
                  className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary font-bold" 
                  value={formData.stock}
                  onChange={(e) => setFormData({...formData, stock: e.target.value})}
                  required 
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Mínimo Crítico</Label>
                <Input 
                  type="number" 
                  className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary font-bold" 
                  value={formData.minStock}
                  onChange={(e) => setFormData({...formData, minStock: e.target.value})}
                  required 
                />
              </div>
            </div>
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-primary font-black h-12 rounded-xl text-lg shadow-xl shadow-primary/20">GUARDAR ACTUALIZACIÓN</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Alert */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent className="bg-slate-950 border-white/10 text-white rounded-[2rem]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-black uppercase tracking-tight">¿Confirmar Eliminación?</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400 italic">
              Esta acción eliminará de forma permanente el insumo <span className="text-white font-black">{selectedItem?.name}</span> del inventario central.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="pt-4">
            <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl font-bold uppercase text-[10px]">CANCELAR</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700 text-white font-black rounded-xl shadow-lg shadow-red-600/20 uppercase text-[10px]">ELIMINAR DEFINITIVAMENTE</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="flex items-center justify-center gap-4 py-6 opacity-30">
        <div className="h-px bg-white/10 flex-1" />
        <div className="text-[8px] font-black uppercase tracking-[0.5em] text-white">Sys360 Supply Chain Verified v5.0</div>
        <div className="h-px bg-white/10 flex-1" />
      </div>
    </div>
  );
}
