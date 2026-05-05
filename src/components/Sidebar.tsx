
"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  Stethoscope
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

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
  const logo = PlaceHolderImages.find(img => img.id === 'clinic-logo');

  return (
    <div className="flex flex-col h-screen w-64 bg-primary text-white shadow-xl fixed left-0 top-0 z-20">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-white p-1 rounded-lg">
          <Stethoscope className="text-primary h-8 w-8" />
        </div>
        <div>
          <h1 className="font-headline font-bold text-xl tracking-tight">Sys360</h1>
          <p className="text-[10px] text-white/70 uppercase tracking-widest">OdontoGestor</p>
        </div>
      </div>

      <nav className="flex-1 mt-4 px-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-secondary text-primary font-semibold shadow-md" 
                  : "hover:bg-white/10 text-white/80"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive ? "text-primary" : "text-white/60 group-hover:text-white")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto space-y-1">
        <Link
          href="/configuracion"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-white/80 hover:bg-white/10",
            pathname === "/configuracion" && "bg-white/20 text-white"
          )}
        >
          <Settings className="h-5 w-5" />
          <span>Configuración</span>
        </Link>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-white/80 hover:bg-destructive hover:text-white">
          <LogOut className="h-5 w-5" />
          <span>Cerrar Sesión</span>
        </button>
        <div className="pt-4 pb-2 px-4 border-t border-white/10 text-center">
          <p className="text-[10px] text-white/50">Contacto Soporte</p>
          <p className="text-xs font-medium text-secondary">+505 78189040</p>
        </div>
      </div>
    </div>
  );
}
