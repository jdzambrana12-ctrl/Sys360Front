
"use client"

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, Plus, AlertTriangle, RefreshCw, Search, ArrowRight, Boxes } from "lucide-react";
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
          <h2 className="text-5xl font-headline font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-500 to-sky-400 tracking-tight">
            Control de Inventario
          </h2>
          <p className="text-sky-400 font-black uppercase text-[10px] tracking-[0.4em] flex items-center gap-2">
            <Boxes size={14} className="text-pink-500" />
            Stock Crítico Sys360 • Rojo, Rosado y Celeste
          </p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="movable-button gap-2 border-sky-500/20 text-sky-400 hover:bg-sky-500/10 h-14 px-8 rounded-2xl font-black uppercase text-xs">
            <RefreshCw size={20} />
            Sincronizar
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="movable-button bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-black h-14 px-8 gap-3 shadow-2xl shadow-pink-600/20 rounded-2xl transition-all">
                <Plus size={24} />
                Registrar Insumo
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-950 border-pink-500/20 text-white sm:max-w-[500px] rounded-[2.5rem] shadow-3xl">
              <DialogHeader>
                <DialogTitle className="text-3xl font-black text-red-500 uppercase tracking-tighter">Nueva Entrada</DialogTitle>
                <CardDescription className="text-slate-400 font-bold italic">Actualización estratégica de existencia clínica.</CardDescription>
              </DialogHeader>
              <form onSubmit={handleAddStock} className="space-y-6 pt-6">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-pink-400 tracking-widest ml-1">Producto / Insumo</Label>
                  <Input placeholder="Ej. Resina A3 Universal" className="h-14 bg-black/60 border-pink-500/20 text-white font-bold rounded-2xl px-6 focus:border-red-500" required />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase text-pink-400 tracking-widest ml-1">Cantidad Nueva</Label>
                    <Input type="number" placeholder="0" className="h-14 bg-black/60 border-pink-500/20 text-white font-bold rounded-2xl px-6 focus:border-red-500" required />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase text-pink-400 tracking-widest ml-1">Costo Unitario (C$)</Label>
                    <Input type="number" placeholder="0.00" className="h-14 bg-black/60 border-pink-500/20 text-white font-bold rounded-2xl px-6 focus:border-red-500" />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-pink-400 tracking-widest ml-1">Categoría Operativa</Label>
                  <Input placeholder="Materiales / Fármacos" className="h-14 bg-black/60 border-pink-500/20 text-white font-bold rounded-2xl px-6 focus:border-red-500" />
                </div>
                <DialogFooter className="pt-6">
                  <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)} className="text-slate-500 font-bold">Cerrar</Button>
                  <Button type="submit" className="bg-pink-600 hover:bg-pink-500 text-white font-black flex-1 h-14 rounded-2xl uppercase text-xs tracking-widest shadow-xl shadow-pink-600/20">Guardar Registro</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <Card className="lg:col-span-1 border-red-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] h-fit border-t-4 border-t-red-600">
          <CardHeader className="bg-red-600/5 border-b border-red-500/10 p-8">
            <div className="flex items-center gap-3 text-red-500">
              <AlertTriangle size={24} />
              <CardTitle className="text-xl font-black uppercase tracking-tight">Alertas Críticas</CardTitle>
            </div>
            <CardDescription className="text-red-400/60 font-black uppercase text-[9px] tracking-widest mt-2">Bajo nivel de existencia</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 p-8">
            {inventory.filter(item => item.stock < item.minStock).map((item) => (
              <div key={item.id} className="p-5 bg-black/40 rounded-2xl border border-red-500/10 hover:border-red-500/30 transition-all group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-600" />
                <p className="text-sm font-black text-white group-hover:text-red-500 transition-colors uppercase tracking-tight">{item.name}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-[10px] font-black text-red-400 bg-red-400/10 px-3 py-1.5 rounded-xl uppercase tracking-widest border border-red-500/20">{item.stock} {item.unit}</span>
                  <ArrowRight size={16} className="text-slate-700 group-hover:text-red-500 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-sky-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] overflow-hidden border-t-4 border-t-sky-500">
          <CardHeader className="flex flex-col lg:flex-row lg:items-center justify-between bg-sky-500/5 p-10 border-b border-sky-500/10 gap-8">
             <CardTitle className="text-2xl text-white font-black uppercase tracking-tighter">Inventario General de Clínica</CardTitle>
             <div className="relative w-full lg:w-96">
                <Search className="absolute left-4 top-4 h-5 w-5 text-sky-500" />
                <Input 
                  placeholder="Filtrar por nombre de insumo..." 
                  className="pl-12 h-14 bg-black/60 border-sky-500/20 text-white font-bold rounded-2xl focus:border-sky-400" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-black/40 border-sky-500/10 hover:bg-black/40">
                  <TableHead className="text-sky-500 font-black uppercase text-[10px] tracking-widest pl-10 py-8">Insumo / Material</TableHead>
                  <TableHead className="text-sky-500 font-black uppercase text-[10px] tracking-widest">Categoría</TableHead>
                  <TableHead className="text-sky-500 font-black uppercase text-[10px] tracking-widest">Nivel de Stock</TableHead>
                  <TableHead className="text-sky-500 font-black uppercase text-[10px] tracking-widest">Existencia</TableHead>
                  <TableHead className="text-right text-sky-500 font-black uppercase text-[10px] tracking-widest pr-10">Acción</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map((item) => {
                  const percentage = Math.min((item.stock / (item.minStock * 2)) * 100, 100);
                  const isLow = item.stock < item.minStock;
                  return (
                    <TableRow key={item.id} className="border-sky-500/5 hover:bg-sky-500/5 transition-all group h-24">
                      <TableCell className="font-black text-white text-base tracking-tight pl-10">{item.name}</TableCell>
                      <TableCell>
                        <span className="text-[10px] bg-pink-500/10 px-4 py-1.5 rounded-xl text-pink-400 font-black uppercase tracking-widest border border-pink-500/20">
                          {item.category}
                        </span>
                      </TableCell>
                      <TableCell className="w-[200px]">
                        <div className="space-y-3">
                          <div className="flex justify-between text-[9px] font-black uppercase tracking-tighter text-slate-500">
                            <span>0%</span>
                            <span>{percentage.toFixed(0)}%</span>
                          </div>
                          <Progress value={percentage} className={`h-2.5 ${isLow ? 'bg-red-900/40' : 'bg-sky-900/40'}`} />
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`font-black text-lg tracking-tighter ${isLow ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.4)]' : 'text-sky-400'}`}>
                          {item.stock} {item.unit}
                        </span>
                      </TableCell>
                      <TableCell className="text-right pr-10">
                        <Button variant="ghost" size="sm" className="h-10 px-6 text-slate-500 hover:text-white hover:bg-white/5 rounded-xl font-black uppercase text-[10px] tracking-widest">Editar</Button>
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
