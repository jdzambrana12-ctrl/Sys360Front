
"use client"

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, FilePlus, Search, Wallet, CreditCard, Coins } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const initialInvoices = [
  { id: "INV-2024-001", patient: "Ana García", amount: 1500.00, status: "Pagado", date: "10/06/2024" },
  { id: "INV-2024-002", patient: "Carlos Ruiz", amount: 8500.00, status: "Pendiente", date: "11/06/2024" },
  { id: "INV-2024-003", patient: "Elena Torres", amount: 2000.00, status: "Vencido", date: "05/06/2024" },
  { id: "INV-2024-004", patient: "Juan Pérez", amount: 12000.00, status: "Parcial", date: "08/06/2024" },
];

export default function BillingPage() {
  const { toast } = useToast();
  const [invoices, setInvoices] = useState(initialInvoices);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Factura Creada",
      description: "El documento ha sido generado y enviado al paciente.",
    });
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Módulo de Facturación</h2>
          <p className="text-muted-foreground">Gestiona cobros, facturas y reportes financieros en Córdobas (C$).</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-white font-semibold gap-2">
              <FilePlus size={18} />
              Nueva Factura
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Generar Nueva Factura</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateInvoice} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Paciente</Label>
                <Input placeholder="Buscar paciente..." required />
              </div>
              <div className="space-y-2">
                <Label>Tratamiento / Concepto</Label>
                <Input placeholder="Ej. Endodoncia pieza 14" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Monto Total (C$)</Label>
                  <Input type="number" step="1" placeholder="0" required />
                </div>
                <div className="space-y-2">
                  <Label>Método de Pago</Label>
                  <Input placeholder="Efectivo / Transferencia" />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancelar</Button>
                <Button type="submit">Generar Factura</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase font-bold tracking-wider">Total Facturado Mes</CardDescription>
            <CardTitle className="text-2xl text-primary flex items-center justify-between">
              C$ 124,500.00
              <Coins className="text-green-500" />
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-white border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase font-bold tracking-wider">Cuentas por Cobrar</CardDescription>
            <CardTitle className="text-2xl text-primary flex items-center justify-between">
              C$ 32,000.00
              <Wallet className="text-amber-500" />
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-white border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase font-bold tracking-wider">Pagos de Hoy</CardDescription>
            <CardTitle className="text-2xl text-primary flex items-center justify-between">
              C$ 8,500.00
              <CreditCard className="text-secondary" />
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card className="border-none shadow-md overflow-hidden bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Facturas Recientes</CardTitle>
          <div className="flex items-center gap-2">
             <div className="relative">
               <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
               <Input placeholder="Buscar factura..." className="pl-9 h-9 w-64" />
             </div>
             <Button variant="outline" size="sm">Filtros</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30">
                <TableHead>No. Factura</TableHead>
                <TableHead>Paciente</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Monto</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-mono text-xs font-bold">{inv.id}</TableCell>
                  <TableCell className="font-medium">{inv.patient}</TableCell>
                  <TableCell>{inv.date}</TableCell>
                  <TableCell className="font-bold text-primary">C$ {inv.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={
                      inv.status === 'Pagado' ? 'default' : 
                      inv.status === 'Vencido' ? 'destructive' : 
                      'secondary'
                    } className={inv.status === 'Pagado' ? 'bg-green-100 text-green-700 hover:bg-green-200 border-none' : ''}>
                      {inv.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" title="Descargar PDF">
                      <Download size={16} />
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
