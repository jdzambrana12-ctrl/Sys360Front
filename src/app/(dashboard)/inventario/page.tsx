
"use client"

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, Plus, AlertTriangle, RefreshCw, Search, Boxes } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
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
  const [formData, setFormData] = useState({ name: "", stock: "", unit: "", category: "Materiales" });

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("sys360_inventory");
    if (saved) {
      try {
        setInventory(JSON.parse(saved));
      } catch (e) {
        setInventory(initialInventory);
      }
    }
    setMounted(true);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("sys360_inventory", JSON.stringify(inventory));
    }
  }, [inventory, mounted]);

  const handleAddStock = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: InventoryItem = {
      id: Date.now(),
      name: formData.name,
      stock: parseInt(formData.stock),
      unit: formData.unit,
      category: formData.category,
      minStock: 10 // Default
    };
    setInventory([newItem, ...inventory]);
    setFormData({ name: "", stock: "", unit: "", category: "Materiales" });
    toast({
      title: "Stock Actualizado",
      description: "El registro ha sido guardado exitosamente.",
    });
  };

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Control de Inventario</h2>
          <p className="text-sm text-muted-foreground font-medium">Gestión de insumos y existencias críticas.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-11 px-6 rounded-xl border-white/10 hover:bg-white/5 text-xs font-bold uppercase tracking-widest">
            <RefreshCw size={18} className="mr-2" />
            Sincronizar
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground font-bold h-11 px-6 rounded-xl shadow-lg shadow-primary/10">
                <Plus size={20} className="mr-2" />
                Añadir Insumo
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-950 border-white/10 text-white rounded-2xl">
              <DialogHeader>
                <DialogTitle className="text-xl">Nuevo Registro de Insumo</DialogTitle>
                <CardDescription>Actualice el inventario con nuevos productos.</CardDescription>
              </DialogHeader>
              <form onSubmit={handleAddStock} className="space-y-4 pt-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-primary uppercase">Producto</Label>
                  <Input 
                    placeholder="Nombre del material" 
                    className="bg-white/5 border-white/10 rounded-xl" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-primary uppercase">Cantidad</Label>
                    <Input 
                      type="number" 
                      placeholder="0" 
                      className="bg-white/5 border-white/10 rounded-xl" 
                      value={formData.stock}
                      onChange={(e) => setFormData({...formData, stock: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-primary uppercase">Unidad</Label>
                    <Input 
                      placeholder="Unidades/Cajas" 
                      className="bg-white/5 border-white/10 rounded-xl" 
                      value={formData.unit}
                      onChange={(e) => setFormData({...formData, unit: e.target.value})}
                    />
                  </div>
                </div>
                <DialogFooter className="pt-4">
                  <Button type="submit" className="w-full bg-primary font-bold h-11 rounded-xl">Guardar</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-1 border-white/5 bg-slate-900/40 h-fit rounded-2xl">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2 text-primary">
              <AlertTriangle size={18} />
              <CardTitle className="text-sm font-bold uppercase tracking-wider">Alertas de Stock</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {inventory.filter(item => item.stock < item.minStock).map((item) => (
              <div key={item.id} className="p-4 bg-white/5 rounded-xl border border-white/5 flex flex-col gap-2">
                <p className="text-xs font-bold text-white">{item.name}</p>
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] text-red-400 font-bold uppercase">Bajo nivel</span>
                  <span className="text-xs font-bold text-white">{item.stock} {item.unit}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-white/5 bg-slate-900/40 shadow-sm overflow-hidden rounded-2xl">
          <CardHeader className="bg-white/5 border-b border-white/5 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
             <div className="flex items-center gap-3">
                <Boxes className="text-primary" size={20} />
                <CardTitle className="text-lg font-bold text-white">Inventario Detallado</CardTitle>
             </div>
             <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar insumo..." className="pl-10 h-10 bg-white/5 border-white/10 rounded-lg text-sm" />
             </div>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-white/5 hover:bg-transparent">
                  <TableHead className="text-[10px] font-bold uppercase text-muted-foreground pl-8 h-12">Insumo</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase text-muted-foreground h-12">Categoría</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase text-muted-foreground h-12">Nivel</TableHead>
                  <TableHead className="text-[10px] font-bold uppercase text-muted-foreground h-12">Stock</TableHead>
                  <TableHead className="text-right text-[10px] font-bold uppercase text-muted-foreground pr-8 h-12">Acción</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inventory.map((item) => {
                  const percentage = Math.min((item.stock / (item.minStock * 2)) * 100, 100);
                  const isLow = item.stock < item.minStock;
                  return (
                    <TableRow key={item.id} className="border-white/5 hover:bg-white/5 h-16 transition-colors">
                      <TableCell className="font-semibold text-white text-sm pl-8">{item.name}</TableCell>
                      <TableCell>
                        <span className="text-[9px] font-bold uppercase text-muted-foreground bg-white/5 px-2 py-1 rounded">
                          {item.category}
                        </span>
                      </TableCell>
                      <TableCell className="w-40">
                         <div className="space-y-2">
                           <Progress value={percentage} className={`h-1.5 ${isLow ? 'bg-red-900/20' : 'bg-primary/20'}`} />
                         </div>
                      </TableCell>
                      <TableCell className={`text-sm font-bold ${isLow ? 'text-red-400' : 'text-white'}`}>
                        {item.stock} {item.unit}
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <Button variant="ghost" className="h-8 px-4 text-xs font-bold text-primary hover:bg-primary/10">Editar</Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
