
"use client"

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, Plus, AlertTriangle, RefreshCw, Search } from "lucide-react";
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

  const filteredInventory = inventory.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddStock = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Registro exitoso",
      description: "Se ha actualizado el stock del producto en el sistema Sys360.",
    });
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Control de Inventario</h2>
          <p className="text-muted-foreground">Gestión de insumos dentales y alertas de reabastecimiento.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <RefreshCw size={18} />
            Sincronizar
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-white font-semibold gap-2">
                <Plus size={18} />
                Registrar Entrada
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Nueva Entrada de Inventario</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddStock} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="prod">Producto</Label>
                  <Input id="prod" placeholder="Ej. Resina A3" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="qty">Cantidad</Label>
                    <Input id="qty" type="number" placeholder="0" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cost">Costo Unitario (C$)</Label>
                    <Input id="cost" type="number" placeholder="0" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prov">Proveedor</Label>
                  <Input id="prov" placeholder="Distribuidora Dental S.A." />
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancelar</Button>
                  <Button type="submit">Guardar Registro</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-1 border-none shadow-md bg-amber-50">
          <CardHeader>
            <div className="flex items-center gap-2 text-amber-600">
              <AlertTriangle size={20} />
              <CardTitle className="text-lg">Stock Crítico</CardTitle>
            </div>
            <CardDescription>Insumos por debajo del mínimo.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {inventory.filter(item => item.stock < item.minStock).map((item) => (
              <div key={item.id} className="p-3 bg-white rounded-xl border border-amber-200 shadow-sm transition-all hover:shadow-md">
                <p className="text-sm font-bold text-slate-800">{item.name}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-red-600 font-bold bg-red-50 px-2 py-0.5 rounded-full">{item.stock} {item.unit}</span>
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Min: {item.minStock}</span>
                </div>
              </div>
            ))}
            {inventory.filter(item => item.stock < item.minStock).length === 0 && (
              <p className="text-sm text-center py-4 text-muted-foreground">Todo el stock está en niveles óptimos.</p>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-none shadow-md overflow-hidden bg-white">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-4 gap-4">
             <CardTitle className="text-lg">Inventario General</CardTitle>
             <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Buscar insumo..." 
                  className="pl-9 h-9" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead>Producto</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Disponibilidad</TableHead>
                  <TableHead>Cantidad</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map((item) => {
                  const percentage = Math.min((item.stock / (item.minStock * 2)) * 100, 100);
                  const isLow = item.stock < item.minStock;
                  return (
                    <TableRow key={item.id} className="hover:bg-accent/5 transition-colors">
                      <TableCell className="font-semibold">{item.name}</TableCell>
                      <TableCell>
                        <span className="text-[10px] bg-primary/5 px-2 py-1 rounded-full text-primary font-bold uppercase tracking-wider">
                          {item.category}
                        </span>
                      </TableCell>
                      <TableCell className="w-[180px]">
                        <div className="space-y-1">
                          <Progress value={percentage} className={`h-1.5 ${isLow ? 'bg-red-500' : 'bg-primary'}`} />
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`font-bold ${isLow ? 'text-red-600' : 'text-primary'}`}>
                          {item.stock} {item.unit}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" className="h-8">Detalles</Button>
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
