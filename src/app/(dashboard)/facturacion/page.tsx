
"use client"

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, FilePlus, Search, Wallet, CreditCard, Coins, FileText } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Factura Generada",
      description: "El comprobante ha sido registrado correctamente en Córdobas (C$).",
    });
    setIsDialogOpen(false);
  };

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-headline font-bold text-white tracking-tight">Facturación</h2>
          <p className="text-secondary font-medium tracking-wide">Gestión financiera centralizada en Córdobas (C$).</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="movable-button bg-secondary hover:bg-secondary/90 text-background font-bold h-12 gap-2 shadow-lg shadow-secondary/20">
              <FilePlus size={20} />
              Emitir Factura
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[450px] bg-slate-900 border-white/10 text-white rounded-3xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Nueva Factura Clínica</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateInvoice} className="space-y-6 pt-6">
              <div className="space-y-2">
                <Label className="text-slate-400 uppercase text-[10px] font-black tracking-widest">Paciente</Label>
                <Input placeholder="Nombre del paciente..." className="h-11 bg-white/5 border-white/10 text-white focus:border-secondary" required />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-400 uppercase text-[10px] font-black tracking-widest">Tratamiento Realizado</Label>
                <Input placeholder="Ej. Calza de resina + Limpieza" className="h-11 bg-white/5 border-white/10 text-white focus:border-secondary" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-400 uppercase text-[10px] font-black tracking-widest">Total (C$)</Label>
                  <Input type="number" step="1" placeholder="0" className="h-11 bg-white/5 border-white/10 text-white focus:border-secondary" required />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-400 uppercase text-[10px] font-black tracking-widest">Método Pago</Label>
                  <Input placeholder="Efectivo / Transferencia" className="h-11 bg-white/5 border-white/10 text-white focus:border-secondary" />
                </div>
              </div>
              <DialogFooter className="pt-4 gap-3">
                <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)} className="text-slate-400 hover:text-white">Cancelar</Button>
                <Button type="submit" className="bg-secondary text-background font-black flex-1 h-12">Generar Documento</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="interactive-card bg-slate-900/50 border-white/5 shadow-xl p-2">
          <CardHeader className="pb-2">
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-500 mb-1">Total Facturado Mes</p>
            <CardTitle className="text-3xl text-white font-bold flex items-center justify-between">
              C$ 124,500.00
              <Coins className="text-green-400 h-6 w-6" />
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="interactive-card bg-slate-900/50 border-white/5 shadow-xl p-2">
          <CardHeader className="pb-2">
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-500 mb-1">Cuentas Pendientes</p>
            <CardTitle className="text-3xl text-white font-bold flex items-center justify-between">
              C$ 32,000.00
              <Wallet className="text-amber-400 h-6 w-6" />
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="interactive-card bg-primary/10 border-primary/20 shadow-xl p-2">
          <CardHeader className="pb-2">
            <p className="text-[10px] uppercase font-black tracking-widest text-primary mb-1">Ingresos Hoy</p>
            <CardTitle className="text-3xl text-white font-bold flex items-center justify-between">
              C$ 8,500.00
              <CreditCard className="text-primary h-6 w-6" />
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card className="border-white/5 bg-slate-900/50 backdrop-blur-xl shadow-2xl overflow-hidden rounded-3xl">
        <CardHeader className="flex flex-col sm:flex-row items-center justify-between bg-white/5 p-8 border-b border-white/5 gap-4">
          <CardTitle className="text-xl text-white flex items-center gap-3">
            <FileText className="text-secondary" />
            Historial de Facturación
          </CardTitle>
          <div className="flex items-center gap-3 w-full sm:w-auto">
             <div className="relative flex-1">
               <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
               <Input placeholder="Buscar por factura o paciente..." className="pl-9 h-11 w-full sm:w-72 bg-white/5 border-white/10 text-white placeholder:text-slate-600 focus:border-secondary" />
             </div>
             <Button variant="outline" className="movable-button border-white/10 text-white hover:bg-white/10 h-11">Filtros</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-white/5 border-white/10 hover:bg-white/5">
                <TableHead className="text-slate-400 font-black uppercase text-[10px] tracking-widest pl-8 py-6">Referencia</TableHead>
                <TableHead className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Paciente</TableHead>
                <TableHead className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Fecha</TableHead>
                <TableHead className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Monto Total</TableHead>
                <TableHead className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Estado</TableHead>
                <TableHead className="text-right text-slate-400 font-black uppercase text-[10px] tracking-widest pr-8">Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                  <TableCell className="font-mono text-xs font-bold text-secondary pl-8">{inv.id}</TableCell>
                  <TableCell className="font-bold text-white text-sm">{inv.patient}</TableCell>
                  <TableCell className="text-slate-400 text-xs">{inv.date}</TableCell>
                  <TableCell className="font-black text-white">C$ {inv.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn(
                      "font-black text-[9px] uppercase border-none px-3 py-1 rounded-lg",
                      inv.status === 'Pagado' ? 'bg-green-500/20 text-green-400' : 
                      inv.status === 'Vencido' ? 'bg-red-500/20 text-red-400' : 
                      'bg-amber-500/20 text-amber-400'
                    )}>
                      {inv.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    <Button variant="ghost" size="icon" className="movable-button h-9 w-9 text-slate-500 hover:text-secondary hover:bg-secondary/10" title="Descargar PDF">
                      <Download size={18} />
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
