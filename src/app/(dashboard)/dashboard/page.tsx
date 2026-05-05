
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  AlertCircle,
  Clock,
  CheckCircle2,
  MoreHorizontal
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";

const data = [
  { name: 'Lun', citas: 12 },
  { name: 'Mar', citas: 19 },
  { name: 'Mie', citas: 15 },
  { name: 'Jue', citas: 22 },
  { name: 'Vie', citas: 25 },
  { name: 'Sab', citas: 8 },
];

const revenueData = [
  { name: 'Ene', income: 45000 },
  { name: 'Feb', income: 52000 },
  { name: 'Mar', income: 48000 },
  { name: 'Abr', income: 61000 },
  { name: 'May', income: 59000 },
];

const stats = [
  { title: "Pacientes Totales", value: "1,284", icon: Users, color: "text-blue-600", trend: "+5% este mes" },
  { title: "Citas Hoy", value: "18", icon: Calendar, color: "text-secondary", trend: "3 pendientes" },
  { title: "Ingresos Mensuales", value: "C$ 48,200", icon: TrendingUp, color: "text-green-600", trend: "+12% vs mes anterior" },
  { title: "Bajo Stock", value: "5", icon: AlertCircle, color: "text-red-500", trend: "Requiere atención" },
];

const recentAppointments = [
  { patient: "Ana García", treatment: "Limpieza Dental", time: "09:00 AM", status: "Completado" },
  { patient: "Carlos Ruiz", treatment: "Extracción", time: "10:30 AM", status: "En Proceso" },
  { patient: "Elena Torres", treatment: "Ortodoncia", time: "12:00 PM", status: "Pendiente" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Bienvenido, Dr. Sys360</h2>
          <p className="text-muted-foreground">Resumen general de tu clínica hoy.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border text-sm font-medium">
          <Clock className="h-4 w-4 text-secondary" />
          <span>{new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx} className="border-none shadow-md hover:shadow-lg transition-shadow bg-white overflow-hidden group">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color} group-hover:scale-110 transition-transform`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-md">
          <CardHeader>
            <CardTitle>Citas Semanales</CardTitle>
            <CardDescription>Flujo de pacientes durante los últimos 6 días laborales.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="citas" fill="#1F5CAD" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Próximas Citas</CardTitle>
              <CardDescription>Hoy, {new Date().toLocaleDateString()}</CardDescription>
            </div>
            <button className="text-muted-foreground hover:text-primary"><MoreHorizontal size={20}/></button>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {recentAppointments.map((app, i) => (
                <div key={i} className="flex items-center justify-between border-l-4 border-secondary pl-4 py-1">
                  <div>
                    <p className="font-semibold text-sm">{app.patient}</p>
                    <p className="text-xs text-muted-foreground">{app.treatment}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-primary">{app.time}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      app.status === 'Completado' ? 'bg-green-100 text-green-700' :
                      app.status === 'En Proceso' ? 'bg-blue-100 text-blue-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
              <button className="w-full text-center text-sm font-semibold text-secondary hover:underline pt-2">
                Ver calendario completo
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>Rendimiento Financiero (Córdobas)</CardTitle>
            <CardDescription>Ingresos facturados los últimos 5 meses.</CardDescription>
          </CardHeader>
          <CardContent className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="income" stroke="#26C6DA" strokeWidth={3} dot={{fill: '#26C6DA', r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-primary text-white">
          <CardHeader>
            <CardTitle className="text-white">Recordatorios del Sistema</CardTitle>
            <CardDescription className="text-white/70">Tareas pendientes de gestión clínica.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                <div>
                  <p className="font-medium text-sm">Actualizar inventario de resinas</p>
                  <p className="text-xs text-white/60 italic">Stock actual: 2 unidades</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                <div>
                  <p className="font-medium text-sm">Revisar facturas pendientes de Mayo</p>
                  <p className="text-xs text-white/60 italic">Total pendiente: C$ 1,200.00</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                <div>
                  <p className="font-medium text-sm">Confirmar citas para mañana Lunes</p>
                  <p className="text-xs text-white/60 italic">12 pacientes por contactar</p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
