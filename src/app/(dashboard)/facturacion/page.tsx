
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

interface Invoice {
  id: string;
  patient: string;
  amount: number;
  status: string;
  date: string;
}

const initialInvoices: Invoice[] = [
  { id: "INV-2024-001", patient: "Ana García", amount: 1500.00, status: "Pagado", date: "10/06/2024" },
  { id: "INV-2024-002", patient: "Carlos Ruiz", amount: 8500.00, status: "Pendiente", date: "11/06/2024" },
  { id: "INV-2024-003", patient: "Elena Torres", amount: 2000.00, status: "Vencido", date: "05/06/2024" },
  { id: "INV-2024-004", patient: "Juan Pérez", amount: 12000.00, status: "Parcial", date: "08/06/2024" },
];

export default function BillingPage() {
  const { toast } = useToast();
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({ patient: "", amount: "" });

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("sys360_invoices");
    if (saved) {
      try {
        setInvoices(JSON.parse(saved));
      } catch (e) {
        setInvoices(initialInvoices);
      }
    }
    setMounted(true);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("sys360_invoices", JSON.stringify(invoices));
    }
  }, [invoices, mounted]);

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const newInvoice: Invoice = {
      id: `INV-${new Date().getFullYear()}-${(invoices.length + 1).toString().padStart(3, '0')}`,
      patient: formData.patient,
      amount: parseFloat(formData.amount),
      status: "Pendiente",
      date: new Date().toLocaleDateString('es-ES')
    };
    setInvoices([newInvoice, ...invoices]);
    setFormData({ patient: "", amount: "" });
    toast({
      title: "Factura Emitida",
      description: "La transacción en Córdobas (C$) ha sido registrada.",
    });
  };

  if (!mounted) return null;

  const totalCollected = invoices.filter(i => i.status === "Pagado").reduce((acc, curr) => acc + curr.amount, 0);
  const totalPending = invoices.filter(i => i.status === "Pendiente").reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Tesorería y Facturación</h2>
          <p className="text-sm text-muted-foreground font-medium">Administración de ingresos y registros contables.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground font-bold h-11 px-6 rounded-xl shadow-lg shadow-primary/10">
              <FilePlus size={18} className="mr-2" />
              Nueva Factura (C$)
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-950 border-white/10 text-white rounded-2xl">
            <DialogHeader>
              <DialogTitle className="text-xl">Nuevo Comprobante</DialogTitle>
              <CardDescription>Registro oficial de ingresos clínicos.</CardDescription>
            </DialogHeader>
            <form onSubmit={handleCreateInvoice} className="space-y-4 pt-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Paciente</Label>
                <Input 
                  placeholder="Nombre completo" 
                  className="bg-white/5 border-white/10 rounded-xl" 
                  value={formData.patient}
                  onChange={(e) => setFormData({...formData, patient: e.target.value})}
                  required 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-primary uppercase">Monto (C$)</Label>
                  <Input 
                    type="number" 
                    placeholder="0" 
                    className="bg-white/5 border-white/10 rounded-xl" 
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    required 
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-primary uppercase">Método</Label>
                  <Input placeholder="Efectivo / POS" className="bg-white/5 border-white/10 rounded-xl" />
                </div>
              </div>
              <DialogFooter className="pt-4">
                <Button type="submit" className="w-full bg-primary font-bold h-11 rounded-xl">Registrar Pago</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Recaudación Total (C$)", val: `C$ ${totalCollected.toLocaleString()}`, icon: Coins },
          { label: "Pendiente Total (C$)", val: `C$ ${totalPending.toLocaleString()}`, icon: Wallet },
          { label: "Transacciones", val: invoices.length.toString(), icon: CreditCard }
        ].map((stat, i) => (
          <Card key={i} className="interactive-card border-white/5 bg-slate-900/40 p-6 rounded-xl">
             <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-1">{stat.label}</p>
             <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-white">{stat.val}</span>
                <stat.icon className="h-5 w-5 text-primary opacity-60" />
             </div>
          </Card>
        ))}
      </div>

      <Card className="border-white/5 bg-slate-900/40 shadow-sm overflow-hidden">
        <CardHeader className="bg-white/5 border-b border-white/5 p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
             <FileText className="text-primary" size={20} />
             <CardTitle className="text-lg font-bold text-white">Historial de Transacciones</CardTitle>
          </div>
          <div className="relative w-full lg:w-80">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Buscar por paciente..." className="pl-10 h-10 bg-white/5 border-white/10 rounded-lg" />
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-white/5 hover:bg-transparent">
                <TableHead className="text-[10px] font-bold uppercase text-muted-foreground pl-8 h-12">Referencia</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-muted-foreground h-12">Paciente</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-muted-foreground h-12">Fecha</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-muted-foreground h-12">Monto</TableHead>
                <TableHead className="text-[10px] font-bold uppercase text-muted-foreground h-12">Estado</TableHead>
                <TableHead className="text-right text-[10px] font-bold uppercase text-muted-foreground pr-8 h-12">Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id} className="border-white/5 hover:bg-white/5 h-16 transition-colors">
                  <TableCell className="font-mono text-[10px] text-primary/80 pl-8">{inv.id}</TableCell>
                  <TableCell className="font-semibold text-white text-sm">{inv.patient}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{inv.date}</TableCell>
                  <TableCell className="font-bold text-white text-sm">C$ {inv.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-[9px] uppercase font-bold border-none px-3 py-1 rounded-md ${
                      inv.status === 'Pagado' ? 'bg-green-500/10 text-green-400' :
                      inv.status === 'Vencido' ? 'bg-red-500/10 text-red-400' :
                      'bg-primary/10 text-primary'
                    }`}>
                      {inv.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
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
