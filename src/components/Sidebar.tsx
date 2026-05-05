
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
  MessageCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ToothIcon } from "@/components/ToothIcon";
import { useToast } from "@/hooks/use-toast";

const menuItems = [
  { icon: LayoutDashboard, label: "Panel", href: "/dashboard" },
  { icon: CalendarDays, label: "Citas", href: "/citas" },
  { icon: Users, label: "Pacientes", href: "/pacientes" },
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
    
    // Pequeño retraso para que el usuario vea el toast antes de la redirección
    setTimeout(() => {
      router.push("/login");
    }, 800);
  };

  const openWhatsApp = (number: string) => {
    const cleanNumber = number.replace(/\s+/g, '').replace('+', '');
    window.open(`https://wa.me/${cleanNumber}`, '_blank');
  };

  return (
    <div className="flex flex-col h-screen w-64 bg-slate-900 text-white shadow-xl fixed left-0 top-0 z-20 border-r border-white/5">
      <div className="p-6 flex flex-col items-center gap-3 border-b border-white/5">
        <div className="bg-primary/10 p-2 rounded-2xl border border-secondary/20 shadow-[0_0_15px_rgba(38,198,218,0.2)]">
          <ToothIcon className="text-secondary h-12 w-12" />
        </div>
        <div className="text-center">
          <h1 className="font-headline font-bold text-2xl tracking-tight text-white">Sys360</h1>
          <p className="text-[9px] text-secondary font-bold uppercase tracking-[0.2em]">Clínica Odontológica</p>
        </div>
      </div>

      <nav className="flex-1 mt-4 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-primary text-white font-semibold shadow-lg shadow-primary/20" 
                  : "hover:bg-white/5 text-slate-400 hover:text-white"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-500 group-hover:text-secondary")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto space-y-1">
        <Link
          href="/configuracion"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-slate-400 hover:bg-white/5 hover:text-white",
            pathname === "/configuracion" && "bg-white/10 text-white"
          )}
        >
          <Settings className="h-5 w-5" />
          <span>Configuración</span>
        </Link>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-slate-400 hover:bg-destructive hover:text-white"
        >
          <LogOut className="h-5 w-5" />
          <span>Cerrar Sesión</span>
        </button>
        
        {/* MULTIPLE WHATSAPP CONTACTS IN SIDEBAR */}
        <div className="pt-4 pb-2 px-2 border-t border-white/5">
          <p className="text-[9px] text-slate-500 uppercase font-bold mb-2 px-2">Soporte WhatsApp</p>
          <div className="space-y-1">
            <button 
              onClick={() => openWhatsApp("+505 81422197")}
              className="w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg text-[10px] text-slate-400 hover:bg-white/5 hover:text-secondary transition-colors"
            >
              <span className="truncate">Soporte 1</span>
              <MessageCircle size={12} className="shrink-0" />
            </button>
            <button 
              onClick={() => openWhatsApp("+505 85418905")}
              className="w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg text-[10px] text-slate-400 hover:bg-white/5 hover:text-secondary transition-colors"
            >
              <span className="truncate">Soporte 2</span>
              <MessageCircle size={12} className="shrink-0" />
            </button>
            <button 
              onClick={() => openWhatsApp("+505 78189040")}
              className="w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg text-[10px] text-slate-400 hover:bg-white/5 hover:text-secondary transition-colors"
            >
              <span className="truncate">Atención</span>
              <MessageCircle size={12} className="shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
