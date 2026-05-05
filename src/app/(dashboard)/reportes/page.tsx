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
  { name: 'Otros', value: 120 },
];

const COLORS = ['#26C6DA', '#1F5CAD', '#FFBB28', '#FF8042', '#8884d8'];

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
          <h2 className="text-4xl font-headline font-bold text-white tracking-tight">Reportes Estadísticos</h2>
          <p className="text-secondary font-medium uppercase text-xs tracking-widest">Análisis de rendimiento integral - C$</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 border-white/10 text-white hover:bg-white/5">
            <Calendar size={18} />
            Enero - Junio 2024
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-black font-bold gap-2">
            <Download size={18} />
            Exportar Informe PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Ingresos Semestrales", val: "C$ 298,000", sub: "+12.5% vs anterior", icon: Coins, color: "text-green-400" },
          { title: "Pacientes Nuevos", val: "142", sub: "+8 este mes", icon: Users, color: "text-primary" },
          { title: "Tratamientos Totales", val: "856", sub: "94% eficiencia", icon: Activity, color: "text-secondary" },
          { title: "Tasa de Retorno", val: "78%", sub: "Pacientes recurrentes", icon: TrendingUp, color: "text-amber-400" }
        ].map((stat, i) => (
          <Card key={i} className="bg-slate-900/40 border-white/5 backdrop-blur-xl shadow-xl hover:-translate-y-1 transition-transform">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-[10px] font-black uppercase tracking-widest text-slate-500">{stat.title}</CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stat.val}</div>
              <p className="text-[10px] text-slate-400 font-medium uppercase mt-1">{stat.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl shadow-2xl overflow-hidden rounded-3xl">
          <CardHeader className="bg-white/5 border-b border-white/5">
            <CardTitle className="text-xl text-white">Ingresos Mensuales Acumulados</CardTitle>
            <CardDescription className="text-slate-400">Valores representados en Córdobas (C$).</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] p-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={incomeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{backgroundColor: '#0f172a', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'}}
                />
                <Bar dataKey="total" fill="#26C6DA" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl shadow-2xl overflow-hidden rounded-3xl">
          <CardHeader className="bg-white/5 border-b border-white/5">
            <CardTitle className="text-xl text-white">Especialidades más Solicitadas</CardTitle>
            <CardDescription className="text-slate-400">Distribución porcentual por tipo de tratamiento.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] flex items-center justify-center p-6">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={treatmentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {treatmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: 'white'}} />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{paddingTop: '20px', color: '#94a3b8'}} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
