
"use client"

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  Download, 
  FilePlus, 
  Search, 
  Wallet, 
  CreditCard, 
  Coins, 
  FileText,
  Trash2,
  MoreVertical,
  Printer
} from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger, 
  DialogFooter 
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface Invoice {
  id: string;
  patient: string;
  amount: number;
  status: 'Pagado' | 'Pendiente' | 'Vencido' | 'Parcial';
  date: string;
  method: string;
}

const initialInvoices: Invoice[] = [
  { id: "INV-2024-001", patient: "Ana María García", amount: 1500.00, status: "Pagado", date: "10/06/2024", method: "Efectivo" },
  { id: "INV-2024-002", patient: "Carlos Roberto Ruiz", amount: 8500.00, status: "Pendiente", date: "11/06/2024", method: "Transferencia" },
  { id: "INV-2024-003", patient: "Elena Victoria Torres", amount: 2000.00, status: "Vencido", date: "05/06/2024", method: "POS" },
];

export default function BillingPage() {
  const { toast } = useToast();
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [mounted, setMounted] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [invoiceToDelete, setInvoiceToDelete] = useState<Invoice | null>(null);
  
  const [formData, setFormData] = useState({ 
    patient: "", 
    amount: "",
    method: "Efectivo"
  });

  // Persistencia de datos
  useEffect(() => {
    const saved = localStorage.getItem("sys360_invoices_v2");
    if (saved) {
      try {
        setInvoices(JSON.parse(saved));
      } catch (e) {
        setInvoices(initialInvoices);
      }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("sys360_invoices_v2", JSON.stringify(invoices));
    }
  }, [invoices, mounted]);

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const newInvoice: Invoice = {
      id: `INV-${new Date().getFullYear()}-${(invoices.length + 1).toString().padStart(3, '0')}`,
      patient: formData.patient,
      amount: parseFloat(formData.amount),
      status: "Pagado",
      date: new Date().toLocaleDateString('es-ES'),
      method: formData.method
    };
    setInvoices([newInvoice, ...invoices]);
    setFormData({ patient: "", amount: "", method: "Efectivo" });
    toast({
      title: "Comprobante Generado",
      description: "La transacción ha sido registrada y guardada con éxito.",
    });
  };

  const handleDeleteClick = (invoice: Invoice) => {
    setInvoiceToDelete(invoice);
    setIsDeleteAlertOpen(true);
  };

  const confirmDelete = () => {
    if (!invoiceToDelete) return;
    setInvoices(invoices.filter(i => i.id !== invoiceToDelete.id));
    setIsDeleteAlertOpen(false);
    toast({
      variant: "destructive",
      title: "Registro Eliminado",
      description: `La factura ${invoiceToDelete.id} ha sido removida del sistema.`,
    });
  };

  const handleDownload = (invoice: Invoice) => {
    toast({
      title: "Descargando Comprobante",
      description: `Generando PDF para ${invoice.patient}...`,
    });
    // Simulación de descarga
    setTimeout(() => {
      toast({
        title: "Descarga Completada",
        description: `El archivo ${invoice.id}.pdf está listo.`,
      });
    }, 1500);
  };

  const filteredInvoices = invoices.filter(inv => 
    inv.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!mounted) return null;

  const totalCollected = invoices.filter(i => i.status === "Pagado").reduce((acc, curr) => acc + curr.amount, 0);
  const totalPending = invoices.filter(i => i.status === "Pendiente").reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter uppercase">Tesorería y Facturación</h2>
          <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
            <Coins size={14} className="text-primary" />
            Control contable y gestión de ingresos institucionales.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-black h-11 px-8 rounded-xl shadow-lg shadow-primary/20 transition-transform hover:scale-105 active:scale-95">
              <FilePlus size={18} className="mr-2" />
              NUEVA FACTURA (C$)
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-950 border-white/10 text-white rounded-[2rem]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black uppercase tracking-tight">Emisión de Comprobante</DialogTitle>
              <CardDescription className="text-slate-400 italic">Registro oficial de ingresos en el ecosistema Sys360.</CardDescription>
            </DialogHeader>
            <form onSubmit={handleCreateInvoice} className="space-y-4 pt-4">
              <div className="space-y-1.5">
                <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Paciente / Cliente</Label>
                <Input 
                  placeholder="Nombre completo" 
                  className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary font-bold" 
                  value={formData.patient}
                  onChange={(e) => setFormData({...formData, patient: e.target.value})}
                  required 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Monto Total (C$)</Label>
                  <Input 
                    type="number" 
                    placeholder="0.00" 
                    className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary font-bold" 
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    required 
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">Método de Pago</Label>
                  <select 
                    className="flex h-12 w-full rounded-xl border border-white/10 bg-slate-900 px-4 text-sm font-bold focus:border-primary outline-none"
                    value={formData.method}
                    onChange={(e) => setFormData({...formData, method: e.target.value})}
                  >
                    <option value="Efectivo">Efectivo</option>
                    <option value="Transferencia">Transferencia</option>
                    <option value="POS / Tarjeta">POS / Tarjeta</option>
                  </select>
                </div>
              </div>
              <DialogFooter className="pt-4">
                <Button type="submit" className="w-full bg-primary font-black h-12 rounded-xl text-lg shadow-xl shadow-primary/20">REGISTRAR Y EMITIR</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Caja Chica / Efectivo", val: `C$ ${totalCollected.toLocaleString()}`, icon: Coins, color: "text-green-400" },
          { label: "Pendiente de Cobro", val: `C$ ${totalPending.toLocaleString()}`, icon: Wallet, color: "text-primary" },
          { label: "Total Transacciones", val: invoices.length.toString(), icon: CreditCard, color: "text-purple-400" }
        ].map((stat, i) => (
          <Card key={i} className="interactive-card border-white/5 bg-slate-900/40 p-6 rounded-2xl border-t-2 border-t-primary/20">
             <p className="text-[10px] uppercase font-black text-muted-foreground tracking-[0.2em] mb-2">{stat.label}</p>
             <div className="flex items-center justify-between">
                <span className="text-3xl font-black text-white">{stat.val}</span>
                <stat.icon className={`h-6 w-6 ${stat.color} opacity-80`} />
             </div>
          </Card>
        ))}
      </div>

      <Card className="border-white/5 bg-slate-900/40 shadow-2xl overflow-hidden rounded-[2.5rem]">
        <CardHeader className="bg-white/2 border-b border-white/5 p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
                <FileText className="text-primary" size={20} />
             </div>
             <div>
                <CardTitle className="text-xl font-black text-white uppercase tracking-tight">Registro de Ingresos</CardTitle>
                <CardDescription className="text-[10px] font-black text-primary uppercase tracking-widest">Sincronizado con base de datos local</CardDescription>
             </div>
          </div>
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Buscar por paciente o referencia..." 
              className="pl-10 h-11 bg-black/40 border-white/10 rounded-xl text-sm font-bold focus:border-primary transition-all" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-white/5 hover:bg-transparent bg-white/2">
                <TableHead className="text-[10px] font-black uppercase text-muted-foreground pl-8 h-14">Ref. ID</TableHead>
                <TableHead className="text-[10px] font-black uppercase text-muted-foreground h-14">Paciente</TableHead>
                <TableHead className="text-[10px] font-black uppercase text-muted-foreground h-14">Fecha Emisión</TableHead>
                <TableHead className="text-[10px] font-black uppercase text-muted-foreground h-14">Monto (C$)</TableHead>
                <TableHead className="text-[10px] font-black uppercase text-muted-foreground h-14">Estado</TableHead>
                <TableHead className="text-right text-[10px] font-black uppercase text-muted-foreground pr-8 h-14">Gestión</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.length > 0 ? (
                filteredInvoices.map((inv) => (
                  <TableRow key={inv.id} className="border-white/5 hover:bg-white/2 h-20 transition-colors group">
                    <TableCell className="font-mono text-[10px] font-black text-primary/80 pl-8">{inv.id}</TableCell>
                    <TableCell>
                       <div className="font-black text-white text-sm tracking-tight">{inv.patient}</div>
                       <div className="text-[9px] font-bold text-muted-foreground uppercase">{inv.method}</div>
                    </TableCell>
                    <TableCell className="text-xs font-bold text-muted-foreground">{inv.date}</TableCell>
                    <TableCell className="font-black text-white text-base">C$ {inv.amount.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[9px] font-black uppercase px-3 py-1 rounded-full border-2 ${
                        inv.status === 'Pagado' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                        inv.status === 'Vencido' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                        'bg-primary/10 text-primary border-primary/20'
                      }`}>
                        {inv.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-500 hover:text-white rounded-xl hover:bg-white/5">
                            <MoreVertical size={20} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-slate-950 border-white/10 text-white w-48 rounded-xl shadow-2xl">
                          <DropdownMenuLabel className="text-[10px] uppercase font-black text-muted-foreground">Acciones</DropdownMenuLabel>
                          <DropdownMenuSeparator className="bg-white/5" />
                          <DropdownMenuItem onClick={() => handleDownload(inv)} className="hover:bg-primary/10 cursor-pointer text-xs font-bold gap-2">
                            <Download size={14} className="text-primary" /> Descargar PDF
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => window.print()} className="hover:bg-primary/10 cursor-pointer text-xs font-bold gap-2">
                            <Printer size={14} className="text-primary" /> Imprimir Ticket
                          </DropdownMenuItem>
                          <DropdownMenuSeparator className="bg-white/5" />
                          <DropdownMenuItem onClick={() => handleDeleteClick(inv)} className="hover:bg-red-500/10 text-red-400 cursor-pointer text-xs font-bold gap-2">
                            <Trash2 size={14} /> Eliminar Registro
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-40 text-center">
                    <div className="flex flex-col items-center justify-center space-y-3 opacity-20">
                       <FileText size={48} />
                       <p className="text-xs font-black uppercase tracking-widest">No se encontraron transacciones</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Delete Confirmation Alert */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent className="bg-slate-950 border-white/10 text-white rounded-[2rem]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-black uppercase tracking-tight">¿Confirmar Eliminación?</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400 italic">
              Esta acción eliminará de forma permanente el registro de facturación <span className="text-white font-black">{invoiceToDelete?.id}</span> de la base de datos institucional.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="pt-4">
            <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl font-bold uppercase text-[10px]">CANCELAR</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700 text-white font-black rounded-xl shadow-lg shadow-red-600/20 uppercase text-[10px]">ELIMINAR DEFINITIVAMENTE</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="flex items-center justify-center gap-4 py-6 opacity-30">
        <div className="h-px bg-white/10 flex-1" />
        <div className="text-[8px] font-black uppercase tracking-[0.5em] text-white">Sys360 Ledger Protocol v4.2 Verified</div>
        <div className="h-px bg-white/10 flex-1" />
      </div>
    </div>
  );
}
