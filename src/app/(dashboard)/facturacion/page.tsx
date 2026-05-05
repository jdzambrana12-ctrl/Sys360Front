
"use client"

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, FilePlus, Search, Wallet, CreditCard, Coins, FileText, Landmark } from "lucide-react";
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
          <h2 className="text-5xl font-headline font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-800 via-slate-400 to-amber-900 tracking-tight">
            Facturación Clínica
          </h2>
          <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.4em] flex items-center gap-2">
            <Landmark size={14} className="text-amber-700" />
            Tesorería Sys360 • Café y Plateado
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="movable-button bg-amber-800 hover:bg-amber-700 text-white font-black h-14 px-8 gap-3 shadow-2xl shadow-amber-900/40 rounded-2xl">
              <FilePlus size={22} />
              Emitir Factura (C$)
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-950 border-amber-800/30 text-white sm:max-w-[500px] rounded-[2.5rem] shadow-3xl">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black text-amber-700 uppercase tracking-tighter">Nuevo Comprobante</DialogTitle>
              <CardDescription className="text-slate-400 font-bold italic">Registro oficial de ingresos en Córdobas.</CardDescription>
            </DialogHeader>
            <form onSubmit={handleCreateInvoice} className="space-y-6 pt-6">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-amber-600 tracking-widest ml-1">Paciente</Label>
                <Input placeholder="Nombre del paciente..." className="h-14 bg-black/60 border-amber-800/20 text-white font-bold rounded-2xl px-6 focus:border-amber-700" required />
              </div>
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-amber-600 tracking-widest ml-1">Tratamiento</Label>
                <Input placeholder="Ej. Endodoncia + Restauración" className="h-14 bg-black/60 border-amber-800/20 text-white font-bold rounded-2xl px-6 focus:border-amber-700" required />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-amber-600 tracking-widest ml-1">Total (C$)</Label>
                  <Input type="number" step="1" placeholder="0" className="h-14 bg-black/60 border-amber-800/20 text-white font-bold rounded-2xl px-6 focus:border-amber-700" required />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-amber-600 tracking-widest ml-1">Método</Label>
                  <Input placeholder="Efectivo / POS" className="h-14 bg-black/60 border-amber-800/20 text-white font-bold rounded-2xl px-6 focus:border-amber-700" />
                </div>
              </div>
              <DialogFooter className="pt-6 gap-4">
                <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)} className="text-slate-500 font-bold">Cancelar</Button>
                <Button type="submit" className="bg-amber-800 hover:bg-amber-700 text-white font-black flex-1 h-14 rounded-2xl uppercase text-xs tracking-widest shadow-xl shadow-amber-900/20">Finalizar Transacción</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: "Total Facturado Mes", val: "C$ 124,500", icon: Coins, color: "text-amber-600", border: "border-amber-800/20" },
          { label: "Cuentas Pendientes", val: "C$ 32,000", icon: Wallet, color: "text-slate-400", border: "border-slate-500/20" },
          { label: "Ingresos Hoy", val: "C$ 8,500", icon: CreditCard, color: "text-amber-700", border: "border-amber-900/20" }
        ].map((stat, i) => (
          <Card key={i} className={`interactive-card bg-slate-950/60 ${stat.border} backdrop-blur-3xl shadow-2xl p-6 rounded-[2rem] border-l-8 ${stat.color.replace('text', 'border')}`}>
            <CardHeader className="p-0 pb-4">
              <p className={`text-[10px] uppercase font-black tracking-[0.3em] ${stat.color} mb-2`}>{stat.label}</p>
              <CardTitle className="text-4xl text-white font-black flex items-center justify-between tracking-tighter">
                {stat.val}
                <stat.icon className={`h-8 w-8 ${stat.color} opacity-40`} />
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Card className="border-amber-800/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] overflow-hidden">
        <CardHeader className="flex flex-col lg:flex-row items-center justify-between bg-amber-900/5 p-10 border-b border-amber-800/10 gap-8">
          <CardTitle className="text-2xl text-white font-black flex items-center gap-4 uppercase tracking-tighter">
            <div className="p-3 bg-amber-800/20 rounded-2xl">
              <FileText className="text-amber-600" size={24} />
            </div>
            Historial Transaccional
          </CardTitle>
          <div className="flex items-center gap-4 w-full lg:w-auto">
             <div className="relative flex-1 lg:w-96">
               <Search className="absolute left-4 top-4 h-5 w-5 text-amber-700" />
               <Input placeholder="Buscar factura o paciente..." className="pl-12 h-14 bg-black/60 border-amber-800/20 text-white font-bold rounded-2xl focus:border-amber-700" />
             </div>
             <Button variant="outline" className="movable-button h-14 px-8 border-slate-500/20 text-slate-400 hover:bg-slate-500/10 rounded-2xl font-black uppercase text-xs tracking-widest">Filtros</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-black/40 border-amber-800/10 hover:bg-black/40">
                <TableHead className="text-amber-700 font-black uppercase text-[10px] tracking-widest pl-10 py-8">Referencia</TableHead>
                <TableHead className="text-amber-700 font-black uppercase text-[10px] tracking-widest">Paciente</TableHead>
                <TableHead className="text-amber-700 font-black uppercase text-[10px] tracking-widest">Fecha Emisión</TableHead>
                <TableHead className="text-amber-700 font-black uppercase text-[10px] tracking-widest">Monto Total</TableHead>
                <TableHead className="text-amber-700 font-black uppercase text-[10px] tracking-widest">Estado</TableHead>
                <TableHead className="text-right text-amber-700 font-black uppercase text-[10px] tracking-widest pr-10">Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id} className="border-amber-800/5 hover:bg-amber-800/5 transition-all group h-24">
                  <TableCell className="font-mono text-xs font-black text-amber-600 pl-10">{inv.id}</TableCell>
                  <TableCell className="font-black text-white text-base tracking-tight">{inv.patient}</TableCell>
                  <TableCell className="text-slate-400 font-bold text-xs uppercase tracking-tighter">{inv.date}</TableCell>
                  <TableCell className="font-black text-white text-lg tracking-tighter">C$ {inv.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn(
                      "font-black text-[9px] uppercase border-none px-4 py-1.5 rounded-xl shadow-lg",
                      inv.status === 'Pagado' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                      inv.status === 'Vencido' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                      'bg-amber-600/10 text-amber-500 border border-amber-600/20'
                    )}>
                      {inv.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-10">
                    <Button variant="ghost" size="icon" className="movable-button h-12 w-12 text-slate-500 hover:text-amber-600 hover:bg-amber-800/10 rounded-2xl">
                      <Download size={24} />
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
