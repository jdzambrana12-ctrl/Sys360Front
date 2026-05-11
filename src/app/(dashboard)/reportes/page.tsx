
"use client"

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";
import { TrendingUp, Users, Coins, Activity, Download, Calendar, FileText, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const incomeData = [
  { month: 'Ene', total: 42000 },
  { month: 'Feb', total: 38000 },
  { month: 'Mar', total: 51000 },
  { month: 'Abr', total: 46000 },
  { month: 'May', total: 59000 },
  { month: 'Jun', total: 62000 },
];

const treatmentData = [
  { name: 'Limpiezas', value: 400 },
  { name: 'Endodoncias', value: 150 },
  { name: 'Ortodoncia', value: 200 },
  { name: 'Implantes', value: 80 },
];

const COLORS = ['#00b4d8', '#64748b', '#0f172a', '#1e293b'];

export default function ReportsPage() {
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDownloadPDF = () => {
    setGenerating(true);
    toast({
      title: "Generando Reporte",
      description: "Compilando datos estadísticos y gráficos...",
    });

    // Simulamos un pequeño retraso para la preparación del documento
    setTimeout(() => {
      setGenerating(false);
      // Utilizamos window.print() que es el método más fiable para generar un PDF 
      // desde el navegador en cualquier dispositivo (PC, Android, iOS).
      window.print();
      
      toast({
        title: "Reporte Listo",
        description: "El documento ha sido enviado al gestor de PDF de su dispositivo.",
      });
    }, 2000);
  };

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10 print:p-0 print:space-y-4">
      {/* Encabezado - Se oculta en impresión si es necesario, pero aquí lo dejamos para el título del PDF */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:border-b print:pb-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter uppercase print:text-black">Análisis y Estadísticas</h2>
          <p className="text-sm text-muted-foreground font-medium flex items-center gap-2 print:text-gray-600">
            <Activity size={16} className="text-primary" />
            Informe de rendimiento institucional Sys360 Nicaragua.
          </p>
        </div>
        <div className="flex gap-3 print:hidden">
          <Button variant="outline" className="h-11 px-6 rounded-xl border-white/10 hover:bg-white/5 text-[10px] font-black uppercase tracking-widest">
            <Calendar size={18} className="mr-2 text-primary" />
            Semestre Actual 2024
          </Button>
          <Button 
            onClick={handleDownloadPDF}
            disabled={generating}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-black h-11 px-8 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
          >
            {generating ? (
              <TrendingUp className="mr-2 h-4 w-4 animate-bounce" />
            ) : (
              <Download size={18} className="mr-2" />
            )}
            {generating ? "PROCESANDO..." : "GUARDAR PDF"}
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Ingresos Totales", val: "C$ 298,000", sub: "+12.5% vs 2023", icon: Coins, color: "text-green-400" },
          { label: "Nuevos Pacientes", val: "142", sub: "Promedio Mensual", icon: Users, color: "text-primary" },
          { label: "Eficiencia Operativa", val: "94%", sub: "SLA Cumplido", icon: Activity, color: "text-purple-400" },
          { label: "Tasa de Retención", val: "78%", sub: "Pacientes Recurrentes", icon: TrendingUp, color: "text-blue-400" }
        ].map((stat, i) => (
          <Card key={i} className="interactive-card border-white/5 bg-slate-900/40 p-6 rounded-2xl border-t-2 border-t-primary/20 print:bg-white print:border-gray-200 print:text-black">
             <div className="flex justify-between items-center mb-4">
                <p className="text-[10px] uppercase font-black text-muted-foreground tracking-[0.2em] print:text-gray-500">{stat.label}</p>
                <stat.icon className={`h-4 w-4 ${stat.color} print:text-black`} />
             </div>
             <div className="text-3xl font-black text-white mb-1 print:text-black">{stat.val}</div>
             <p className="text-[10px] text-primary font-black uppercase tracking-tight print:text-gray-600">{stat.sub}</p>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-white/5 bg-slate-900/40 rounded-[2.5rem] overflow-hidden shadow-2xl print:bg-white print:border-gray-200">
          <CardHeader className="bg-white/2 p-8 border-b border-white/5 print:bg-gray-50 print:border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg border border-primary/20 print:hidden">
                <TrendingUp className="text-primary" size={20} />
              </div>
              <div>
                <CardTitle className="text-xl font-black text-white uppercase tracking-tight print:text-black">Flujo de Ingresos</CardTitle>
                <CardDescription className="text-[10px] font-black text-primary uppercase tracking-widest print:text-gray-500">Consolidado Mensual C$</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="h-[350px] pt-10 px-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={incomeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 11, fontWeight: 'bold'}} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 11, fontWeight: 'bold'}} 
                />
                <Tooltip 
                  contentStyle={{backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', color: 'white'}} 
                  itemStyle={{fontWeight: 'bold'}}
                />
                <Bar dataKey="total" fill="#00b4d8" radius={[6, 6, 0, 0]} barSize={45} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-white/5 bg-slate-900/40 rounded-[2.5rem] overflow-hidden shadow-2xl print:bg-white print:border-gray-200">
          <CardHeader className="bg-white/2 p-8 border-b border-white/5 print:bg-gray-50 print:border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg border border-primary/20 print:hidden">
                <FileText className="text-primary" size={20} />
              </div>
              <div>
                <CardTitle className="text-xl font-black text-white uppercase tracking-tight print:text-black">Distribución de Servicios</CardTitle>
                <CardDescription className="text-[10px] font-black text-primary uppercase tracking-widest print:text-gray-500">Participación por Tratamiento</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="h-[350px] pt-6 flex flex-col items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={treatmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {treatmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0.2)" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', color: 'white'}}
                />
                <Legend 
                  iconType="circle" 
                  wrapperStyle={{fontSize: '11px', fontWeight: 'bold', paddingTop: '30px', textTransform: 'uppercase'}} 
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Audit Info - Evidence Footer */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-8 bg-white/2 rounded-[2rem] border border-white/5 print:bg-gray-50 print:border-gray-200 print:text-black">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20">
            <CheckCircle2 className="text-green-400" size={24} />
          </div>
          <div>
            <p className="text-xs font-black text-white uppercase tracking-tight print:text-black">Certificación de Datos</p>
            <p className="text-[10px] text-muted-foreground font-bold print:text-gray-500">Sincronizado con Ledger Sys360 • {new Date().toLocaleDateString('es-NI', { dateStyle: 'full' })}</p>
          </div>
        </div>
        <div className="text-right print:text-center">
          <p className="text-[8px] font-black text-primary uppercase tracking-[0.5em] mb-1">Evidencia Operativa Digital</p>
          <p className="text-[10px] font-bold text-muted-foreground italic">Código de Verificación: SYS-STAT-{Math.random().toString(36).substring(2, 10).toUpperCase()}</p>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          nav, aside, button, .print\\:hidden {
            display: none !important;
          }
          main {
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
          }
          .max-w-7xl {
            max-width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}
