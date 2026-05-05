"use client"

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, Plus, AlertTriangle, RefreshCw, Search, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const initialInventory = [
  { id: 1, name: "Resina A2 3M", category: "Materiales", stock: 15, minStock: 20, unit: "Jeringas" },
  { id: 2, name: "Guantes Nitrilo (M)", category: "Consumibles", stock: 120, minStock: 50, unit: "Cajas" },
  { id: 3, name: "Anestesia Lidocaína", category: "Fármacos", stock: 8, minStock: 10, unit: "Cajas" },
  { id: 4, name: "Eyectores de Saliva", category: "Consumibles", stock: 300, minStock: 100, unit: "Unidades" },
  { id: 5, name: "Agujas Cortas 27G", category: "Consumibles", stock: 45, minStock: 60, unit: "Unidades" },
];

export default function InventoryPage() {
  const { toast } = useToast();
  const [inventory, setInventory] = useState(initialInventory);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredInventory = inventory.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddStock = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Stock Actualizado",
      description: "Los cambios han sido registrados en la base de datos de Sys360.",
    });
    setIsDialogOpen(false);
  };

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-headline font-bold text-white tracking-tight">Control de Inventario</h2>
          <p className="text-secondary font-medium tracking-wide">Gestión estratégica de insumos clínicos</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 border-white/10 text-white hover:bg-white/5 h-12">
            <RefreshCw size={18} />
            Sincronizar
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-black font-bold h-12 gap-2 shadow-lg shadow-primary/20 transition-all hover:scale-105">
                <Plus size={20} />
                Registrar Insumo
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-900 border-white/10 text-white sm:max-w-[450px]">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">Nueva Entrada</DialogTitle>
                <CardDescription className="text-slate-400">Añade stock al inventario general.</CardDescription>
              </DialogHeader>
              <form onSubmit={handleAddStock} className="space-y-6 pt-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Nombre del Producto</Label>
                  <Input placeholder="Ej. Resina A3 Universal" className="bg-white/5 border-white/10 text-white" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Cantidad</Label>
                    <Input type="number" placeholder="0" className="bg-white/5 border-white/10 text-white" required />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Costo Unit. (C$)</Label>
                    <Input type="number" placeholder="0.00" className="bg-white/5 border-white/10 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Categoría</Label>
                  <Input placeholder="Materiales / Fármacos" className="bg-white/5 border-white/10 text-white" />
                </div>
                <DialogFooter className="pt-4">
                  <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)} className="text-slate-400 hover:text-white">Cancelar</Button>
                  <Button type="submit" className="bg-primary text-black font-bold flex-1">Guardar Registro</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <Card className="lg:col-span-1 border-white/5 bg-slate-900/50 backdrop-blur-xl shadow-2xl rounded-3xl h-fit">
          <CardHeader className="bg-amber-500/10 border-b border-amber-500/20 rounded-t-3xl">
            <div className="flex items-center gap-2 text-amber-400">
              <AlertTriangle size={20} />
              <CardTitle className="text-lg">Alertas de Stock</CardTitle>
            </div>
            <CardDescription className="text-amber-400/60 font-medium">Insumos en nivel crítico</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            {inventory.filter(item => item.stock < item.minStock).map((item) => (
              <div key={item.id} className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-amber-500/30 transition-all group">
                <p className="text-sm font-bold text-white group-hover:text-amber-400">{item.name}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-xs font-black text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full uppercase tracking-tighter">{item.stock} {item.unit}</span>
                  <ArrowRight size={14} className="text-slate-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-white/5 bg-slate-900/50 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between bg-white/5 p-8 border-b border-white/5 gap-4">
             <CardTitle className="text-xl text-white">Inventario General de Clínica</CardTitle>
             <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <Input 
                  placeholder="Filtrar por nombre..." 
                  className="pl-10 h-11 bg-white/5 border-white/10 text-white placeholder:text-slate-600 focus:border-primary" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-white/5 border-white/10 hover:bg-white/5">
                  <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest pl-8">Insumo</TableHead>
                  <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Categoría</TableHead>
                  <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Nivel de Stock</TableHead>
                  <TableHead className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Existencia</TableHead>
                  <TableHead className="text-right text-[10px] font-black uppercase text-slate-500 tracking-widest pr-8">Acción</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map((item) => {
                  const percentage = Math.min((item.stock / (item.minStock * 2)) * 100, 100);
                  const isLow = item.stock < item.minStock;
                  return (
                    <TableRow key={item.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                      <TableCell className="font-bold text-white pl-8">{item.name}</TableCell>
                      <TableCell>
                        <span className="text-[10px] bg-primary/10 px-3 py-1 rounded-full text-primary font-black uppercase tracking-widest border border-primary/20">
                          {item.category}
                        </span>
                      </TableCell>
                      <TableCell className="w-[180px]">
                        <div className="space-y-2">
                          <Progress value={percentage} className={`h-1.5 ${isLow ? 'bg-amber-500/20' : 'bg-primary/20'}`} />
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`font-black text-sm ${isLow ? 'text-amber-400' : 'text-white'}`}>
                          {item.stock} {item.unit}
                        </span>
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <Button variant="ghost" size="sm" className="h-8 text-slate-400 hover:text-white hover:bg-white/5">Editar</Button>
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
