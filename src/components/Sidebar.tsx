
"use client"

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  CalendarDays, 
  Users, 
  FileText, 
  Package, 
  BarChart3, 
  MessageSquareQuote, 
  Settings,
  LogOut,
  MessageCircle,
  Stethoscope
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ToothIcon } from "@/components/ToothIcon";
import { useToast } from "@/hooks/use-toast";

const menuItems = [
  { icon: LayoutDashboard, label: "Panel", href: "/dashboard" },
  { icon: CalendarDays, label: "Citas", href: "/citas" },
  { icon: Users, label: "Pacientes", href: "/pacientes" },
  { icon: Stethoscope, label: "Doctores", href: "/doctores" },
  { icon: FileText, label: "Facturación", href: "/facturacion" },
  { icon: Package, label: "Inventario", href: "/inventario" },
  { icon: BarChart3, label: "Reportes", href: "/reportes" },
  { icon: MessageSquareQuote, label: "Asistente IA", href: "/comunicacion" },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = () => {
    toast({
      title: "Sesión Finalizada",
      description: "Has salido del sistema de forma segura.",
    });
    
    setTimeout(() => {
      router.push("/login");
    }, 800);
  };

  const openWhatsApp = (number: string) => {
    const cleanNumber = number.replace(/\s+/g, '').replace('+', '');
    window.open(`https://wa.me/${cleanNumber}`, '_blank');
  };

  return (
    <div className="flex flex-col h-screen w-64 bg-slate-950 text-white shadow-[10px_0_30px_rgba(0,0,0,0.5)] fixed left-0 top-0 z-20 border-r border-white/5">
      <div className="p-8 flex flex-col items-center gap-4 border-b border-white/5 bg-white/5">
        <div className="bg-secondary/10 p-3 rounded-2xl border border-secondary/30 shadow-[0_0_25px_rgba(38,198,218,0.3)] hover:scale-110 transition-transform cursor-pointer overflow-hidden">
          <ToothIcon className="text-secondary" size={48} />
        </div>
        <div className="text-center">
          <h1 className="font-headline font-black text-3xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 via-pink-500 to-purple-600">Sys360</h1>
          <p className="text-[9px] text-secondary font-black uppercase tracking-[0.3em]">CLÍNICA ODONTOLÓGICA</p>
        </div>
      </div>

      <nav className="flex-1 mt-6 px-4 space-y-2 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-4 rounded-2xl transition-all duration-300 group movable-button",
                isActive 
                  ? "bg-primary text-white font-bold shadow-2xl shadow-primary/40 border border-white/10" 
                  : "hover:bg-white/5 text-slate-400 hover:text-white"
              )}
            >
              <item.icon className={cn("h-5 w-5 transition-colors", isActive ? "text-white" : "text-slate-500 group-hover:text-secondary")} />
              <span className="text-sm tracking-wide">{item.label}</span>
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_10px_#26C6DA]" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto space-y-2 bg-black/20">
        <Link
          href="/configuracion"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-slate-400 hover:bg-white/5 hover:text-white group",
            pathname === "/configuracion" && "bg-white/5 text-white border border-white/5"
          )}
        >
          <Settings className="h-5 w-5 group-hover:rotate-90 transition-transform" />
          <span className="text-sm">Configuración</span>
        </Link>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-slate-500 hover:bg-destructive hover:text-white group"
        >
          <LogOut className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm">Cerrar Sesión</span>
        </button>
        
        <div className="pt-4 pb-2 px-2 border-t border-white/5">
          <p className="text-[8px] text-slate-600 font-black uppercase mb-3 px-2 tracking-widest">Soporte Técnico</p>
          <div className="space-y-1">
            {["+505 81422197", "+505 85418905", "+505 78189040"].map((num, i) => (
              <button 
                key={num}
                onClick={() => openWhatsApp(num)}
                className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-[10px] text-slate-400 hover:bg-secondary/10 hover:text-secondary transition-all group"
              >
                <span className="font-bold opacity-70 group-hover:opacity-100 italic">Línea {i+1}</span>
                <MessageCircle size={14} className="shrink-0 group-hover:scale-125 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
