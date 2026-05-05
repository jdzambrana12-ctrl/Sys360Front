
"use client"

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, FilePlus, Search, Wallet, CreditCard, Coins, ArrowRight } from "lucide-react";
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
      title: "Factura Generada con Éxito",
      description: "El comprobante ha sido registrado en el sistema Sys360.",
    });
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-headline font-bold text-white tracking-tight">Facturación</h2>
          <p className="text-secondary font-medium">Gestión financiera de la clínica - Cifras en Córdobas (C$).</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="movable-button bg-secondary hover:bg-secondary/90 text-background font-bold h-12 gap-2 shadow-lg shadow-secondary/20">
              <FilePlus size={20} />
              Emitir Factura
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[450px] bg-slate-900 border-white/10 text-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Nueva Factura</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateInvoice} className="space-y-6 pt-6">
              <div className="space-y-2">
                <Label className="text-slate-400 uppercase text-[10px] font-black tracking-widest">Paciente Receptivo</Label>
                <Input placeholder="Nombre del paciente..." className="bg-white/5 border-white/10 text-white focus:border-secondary" required />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-400 uppercase text-[10px] font-black tracking-widest">Descripción del Tratamiento</Label>
                <Input placeholder="Ej. Limpieza dental + Fluorización" className="bg-white/5 border-white/10 text-white focus:border-secondary" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-400 uppercase text-[10px] font-black tracking-widest">Monto (C$)</Label>
                  <Input type="number" step="1" placeholder="0" className="bg-white/5 border-white/10 text-white focus:border-secondary" required />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-400 uppercase text-[10px] font-black tracking-widest">Método</Label>
                  <Input placeholder="Transferencia / Efectivo" className="bg-white/5 border-white/10 text-white focus:border-secondary" />
                </div>
              </div>
              <DialogFooter className="pt-4 gap-3">
                <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)} className="text-slate-400 hover:text-white hover:bg-white/5">Cancelar</Button>
                <Button type="submit" className="bg-secondary text-background font-bold flex-1">Generar Documento</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="interactive-card bg-slate-900/50 border-white/5 shadow-xl">
          <CardHeader className="pb-2">
            <CardDescription className="text-[10px] uppercase font-black tracking-widest text-slate-500">Total Facturado Mes</CardDescription>
            <CardTitle className="text-3xl text-white font-bold flex items-center justify-between">
              C$ 124,500.00
              <Coins className="text-green-400 h-6 w-6" />
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="interactive-card bg-slate-900/50 border-white/5 shadow-xl">
          <CardHeader className="pb-2">
            <CardDescription className="text-[10px] uppercase font-black tracking-widest text-slate-500">Cuentas Pendientes</CardDescription>
            <CardTitle className="text-3xl text-white font-bold flex items-center justify-between">
              C$ 32,000.00
              <Wallet className="text-amber-400 h-6 w-6" />
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="interactive-card bg-secondary/10 border-secondary/20 shadow-xl shadow-secondary/5">
          <CardHeader className="pb-2">
            <CardDescription className="text-[10px] uppercase font-black tracking-widest text-secondary">Ingresos Hoy</CardDescription>
            <CardTitle className="text-3xl text-white font-bold flex items-center justify-between">
              C$ 8,500.00
              <CreditCard className="text-secondary h-6 w-6" />
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card className="border-white/5 bg-slate-900/50 backdrop-blur-xl shadow-2xl overflow-hidden rounded-3xl">
        <CardHeader className="flex flex-col sm:flex-row items-center justify-between bg-white/5 p-8 border-b border-white/5 gap-4">
          <CardTitle className="text-xl text-white flex items-center gap-2">
            <FileText className="text-secondary" />
            Historial de Facturación
          </CardTitle>
          <div className="flex items-center gap-3 w-full sm:w-auto">
             <div className="relative flex-1">
               <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
               <Input placeholder="Buscar factura..." className="pl-9 h-10 w-full sm:w-72 bg-white/5 border-white/10 text-white placeholder:text-slate-600 focus:border-secondary" />
             </div>
             <Button variant="outline" className="movable-button border-white/10 text-white hover:bg-white/10">Filtros</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-white/5 border-white/10 hover:bg-white/5">
                <TableHead className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Referencia</TableHead>
                <TableHead className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Paciente</TableHead>
                <TableHead className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Fecha</TableHead>
                <TableHead className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Monto Total</TableHead>
                <TableHead className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Estatus</TableHead>
                <TableHead className="text-right text-slate-400 font-black uppercase text-[10px] tracking-widest">Operación</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                  <TableCell className="font-mono text-xs font-bold text-secondary">{inv.id}</TableCell>
                  <TableCell className="font-bold text-white">{inv.patient}</TableCell>
                  <TableCell className="text-slate-400 text-xs">{inv.date}</TableCell>
                  <TableCell className="font-black text-white">C$ {inv.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn(
                      "font-black text-[10px] uppercase border-none px-3 py-1",
                      inv.status === 'Pagado' ? 'bg-green-500/20 text-green-400' : 
                      inv.status === 'Vencido' ? 'bg-red-500/20 text-red-400' : 
                      'bg-amber-500/20 text-amber-400'
                    )}>
                      {inv.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="movable-button h-8 w-8 text-slate-500 hover:text-secondary hover:bg-secondary/10" title="Ver PDF">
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

function FileText(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  )
}
