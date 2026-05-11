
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
  Stethoscope,
  Globe
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ToothIcon } from "@/components/ToothIcon";
import { useToast } from "@/hooks/use-toast";

const menuItems = [
  { icon: LayoutDashboard, label: "Panel Principal", href: "/dashboard" },
  { icon: CalendarDays, label: "Agenda y Citas", href: "/citas" },
  { icon: Users, label: "Pacientes", href: "/pacientes" },
  { icon: Stethoscope, label: "Staff Médico", href: "/doctores" },
  { icon: FileText, label: "Facturación", href: "/facturacion" },
  { icon: Package, label: "Inventario", href: "/inventario" },
  { icon: BarChart3, label: "Estadísticas", href: "/reportes" },
  { icon: MessageSquareQuote, label: "Asistente IA", href: "/comunicacion" },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = () => {
    toast({
      title: "Cierre de Sesión",
      description: "Saliendo del ecosistema Sys360...",
    });
    setTimeout(() => {
      router.push("/login");
    }, 800);
  };

  return (
    <div className="flex flex-col h-screen w-64 bg-slate-950 text-white shadow-xl fixed left-0 top-0 z-20 border-r border-white/5">
      <div className="p-8 flex flex-col items-center gap-4 bg-white/2 border-b border-white/5">
        <div className="p-2 bg-primary/10 rounded-xl border border-primary/20 hover:scale-110 transition-transform duration-500 cursor-pointer">
          <ToothIcon size={44} />
        </div>
        <div className="text-center">
          <h1 className="font-black text-2xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FF69B4] to-[#8A2BE2] uppercase">
            Sys360
          </h1>
          <p className="text-[8px] text-primary font-bold uppercase tracking-[0.4em]">Gestión Odontológica</p>
        </div>
      </div>

      <nav className="flex-1 mt-6 px-4 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group text-sm font-semibold",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                  : "hover:bg-white/5 text-slate-400 hover:text-white"
              )}
            >
              <item.icon className={cn("h-4 w-4 transition-colors", isActive ? "text-primary-foreground" : "text-slate-500 group-hover:text-primary")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-white/5 space-y-1">
        <Link
          href="/configuracion"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-slate-400 hover:bg-white/5 hover:text-white group text-sm font-semibold",
            pathname === "/configuracion" && "bg-white/5 text-white"
          )}
        >
          <Settings className="h-4 w-4 group-hover:rotate-90 transition-transform duration-500" />
          <span>Configuración</span>
        </Link>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-slate-500 hover:bg-red-500/10 hover:text-red-400 group text-sm font-semibold"
        >
          <LogOut className="h-4 w-4" />
          <span>Cerrar Sesión</span>
        </button>
        <div className="pt-4 flex items-center justify-center gap-2 opacity-20">
           <Globe size={12} />
           <span className="text-[8px] font-bold uppercase tracking-widest">Sys360 Nicaragua v2.8</span>
        </div>
      </div>
    </div>
  );
}
