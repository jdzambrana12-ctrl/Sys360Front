
"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, Plus, AlertTriangle, RefreshCw } from "lucide-react";

const inventory = [
  { name: "Resina A2 3M", category: "Materiales", stock: 15, minStock: 20, unit: "Jeringas" },
  { name: "Guantes Nitrilo (M)", category: "Consumibles", stock: 120, minStock: 50, unit: "Cajas" },
  { name: "Anestesia Lidocaína", category: "Fármacos", stock: 8, minStock: 10, unit: "Cajas" },
  { name: "Eyectores de Saliva", category: "Consumibles", stock: 300, minStock: 100, unit: "Unidades" },
  { name: "Agujas Cortas 27G", category: "Consumibles", stock: 45, minStock: 60, unit: "Unidades" },
];

export default function InventoryPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Control de Inventario</h2>
          <p className="text-muted-foreground">Gestión de insumos dentales y alertas de reabastecimiento.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <RefreshCw size={18} />
            Sincronizar
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-white font-semibold gap-2">
            <Plus size={18} />
            Registrar Entrada
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-1 border-none shadow-md bg-amber-50">
          <CardHeader>
            <div className="flex items-center gap-2 text-amber-600">
              <AlertTriangle size={20} />
              <CardTitle className="text-lg">Alertas Críticas</CardTitle>
            </div>
            <CardDescription>Productos por debajo del stock mínimo.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {inventory.filter(item => item.stock < item.minStock).map((item, i) => (
              <div key={i} className="p-3 bg-white rounded-lg border border-amber-200 shadow-sm">
                <p className="text-sm font-bold text-slate-800">{item.name}</p>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-xs text-red-500 font-bold">{item.stock} {item.unit} restantes</span>
                  <span className="text-[10px] text-muted-foreground">Mín: {item.minStock}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-none shadow-md overflow-hidden bg-white">
          <CardHeader>
             <CardTitle className="text-lg">Stock de Materiales</CardTitle>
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
                {inventory.map((item) => {
                  const percentage = Math.min((item.stock / (item.minStock * 2)) * 100, 100);
                  const isLow = item.stock < item.minStock;
                  return (
                    <TableRow key={item.name}>
                      <TableCell className="font-semibold">{item.name}</TableCell>
                      <TableCell>
                        <span className="text-xs bg-accent px-2 py-0.5 rounded text-primary font-medium">
                          {item.category}
                        </span>
                      </TableCell>
                      <TableCell className="w-[200px]">
                        <div className="space-y-1">
                          <Progress value={percentage} className={`h-2 ${isLow ? 'bg-red-100' : 'bg-blue-100'}`} />
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`font-bold ${isLow ? 'text-red-500' : 'text-primary'}`}>
                          {item.stock} {item.unit}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Detalles</Button>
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
