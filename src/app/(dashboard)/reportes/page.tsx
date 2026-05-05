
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
import { TrendingUp, Users, Coins, Activity, Download, Calendar, Sparkles } from "lucide-react";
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

const COLORS = ['#f97316', '#cbd5e1', '#ec4899', '#f472b6', '#fb923c'];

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
          <h2 className="text-5xl font-headline font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-slate-300 to-pink-500 tracking-tight">
            Análisis Estadístico
          </h2>
          <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.4em] flex items-center gap-2">
            <Sparkles size={14} className="text-orange-500" />
            Rendimiento Premium • Naranja, Plata y Rosado
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="movable-button gap-2 border-orange-500/20 text-orange-400 hover:bg-orange-500/10 h-12 rounded-2xl">
            <Calendar size={18} />
            Ene - Jun 2024
          </Button>
          <Button className="movable-button bg-pink-600 hover:bg-pink-500 text-white font-black h-12 gap-2 shadow-xl shadow-pink-600/20 rounded-2xl">
            <Download size={18} />
            Exportar PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Ingresos Semestrales", val: "C$ 298,000", sub: "+12.5% vs anterior", icon: Coins, color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20" },
          { title: "Pacientes Nuevos", val: "142", sub: "+8 este mes", icon: Users, color: "text-slate-300", bg: "bg-slate-300/10", border: "border-slate-300/20" },
          { title: "Tratamientos Totales", val: "856", sub: "94% eficiencia", icon: Activity, color: "text-pink-500", bg: "bg-pink-500/10", border: "border-pink-500/20" },
          { title: "Tasa de Retorno", val: "78%", sub: "Pacientes recurrentes", icon: TrendingUp, color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/20" }
        ].map((stat, i) => (
          <Card key={i} className={`interactive-card ${stat.bg} ${stat.border} backdrop-blur-3xl shadow-2xl rounded-[2rem] border-t-4 overflow-hidden`}>
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className={`text-[10px] font-black uppercase tracking-widest ${stat.color}`}>{stat.title}</CardTitle>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black text-white tracking-tighter">{stat.val}</div>
              <p className="text-[10px] text-slate-400 font-black uppercase mt-1 tracking-widest">{stat.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-orange-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] overflow-hidden border-t-4 border-t-orange-500">
          <CardHeader className="bg-orange-500/5 border-b border-orange-500/10 p-8">
            <CardTitle className="text-xl text-white font-black uppercase tracking-tight">Ingresos Mensuales (C$)</CardTitle>
            <CardDescription className="text-orange-400/60 font-bold uppercase text-[9px] tracking-widest">Flujo financiero en moneda local</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] p-8">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={incomeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(249, 115, 22, 0.05)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 900}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#f97316', fontSize: 10, fontWeight: 900}} />
                <Tooltip 
                  cursor={{fill: 'rgba(249, 115, 22, 0.05)'}}
                  contentStyle={{backgroundColor: '#050505', borderRadius: '16px', border: '1px solid rgba(249, 115, 22, 0.2)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)'}}
                />
                <Bar dataKey="total" fill="#f97316" radius={[8, 8, 0, 0]} barSize={45}>
                  {incomeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#f97316' : '#ec4899'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-pink-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] overflow-hidden border-t-4 border-t-pink-500">
          <CardHeader className="bg-pink-500/5 border-b border-pink-500/10 p-8">
            <CardTitle className="text-xl text-white font-black uppercase tracking-tight">Especialidades</CardTitle>
            <CardDescription className="text-pink-400/60 font-bold uppercase text-[9px] tracking-widest">Distribución de tratamientos</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] flex items-center justify-center p-8">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={treatmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {treatmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{backgroundColor: '#050505', borderRadius: '12px', border: '1px solid rgba(236, 72, 153, 0.2)', color: 'white'}} />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{paddingTop: '20px', color: '#94a3b8', fontSize: '10px', fontWeight: 'bold'}} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
