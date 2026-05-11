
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
import { TrendingUp, Users, Coins, Activity, Download, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Análisis y Estadísticas</h2>
          <p className="text-sm text-muted-foreground font-medium">Informes consolidados de rendimiento clínico.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-11 px-6 rounded-xl border-white/10 hover:bg-white/5 text-xs font-bold uppercase tracking-widest">
            <Calendar size={18} className="mr-2 text-primary" />
            2024 Semestre 1
          </Button>
          <Button className="bg-primary text-primary-foreground font-bold h-11 px-6 rounded-xl shadow-lg shadow-primary/10">
            <Download size={18} className="mr-2" />
            Generar PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Ingresos", val: "C$ 298,000", sub: "+12.5% vs 2023", icon: Coins },
          { label: "Pacientes Nuevos", val: "142", sub: "Promedio mensual", icon: Users },
          { label: "Eficiencia Clínica", val: "94%", sub: "Tasa de cumplimiento", icon: Activity },
          { label: "Retención", val: "78%", sub: "Pacientes recurrentes", icon: TrendingUp }
        ].map((stat, i) => (
          <Card key={i} className="interactive-card border-white/5 bg-slate-900/40 p-6 rounded-xl">
             <div className="flex justify-between items-center mb-4">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">{stat.label}</p>
                <stat.icon className="h-4 w-4 text-primary" />
             </div>
             <div className="text-2xl font-bold text-white mb-1">{stat.val}</div>
             <p className="text-[10px] text-primary font-bold uppercase tracking-tight">{stat.sub}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-white/5 bg-slate-900/40 rounded-2xl overflow-hidden">
          <CardHeader className="bg-white/2 p-6 border-b border-white/5">
            <CardTitle className="text-lg font-bold text-white">Ingresos Mensuales</CardTitle>
            <CardDescription className="text-xs">Flujo financiero consolidado por mes.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] pt-6 px-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={incomeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                <Tooltip contentStyle={{backgroundColor: '#0f172a', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)'}} />
                <Bar dataKey="total" fill="#00b4d8" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-white/5 bg-slate-900/40 rounded-2xl overflow-hidden">
          <CardHeader className="bg-white/2 p-6 border-b border-white/5">
            <CardTitle className="text-lg font-bold text-white">Distribución de Servicios</CardTitle>
            <CardDescription className="text-xs">Participación por tipo de tratamiento.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] pt-6 flex flex-col items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={treatmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {treatmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{backgroundColor: '#0f172a', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)'}} />
                <Legend iconType="circle" wrapperStyle={{fontSize: '10px', paddingTop: '20px'}} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
