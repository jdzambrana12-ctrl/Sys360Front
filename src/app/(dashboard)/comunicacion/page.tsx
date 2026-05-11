
"use client"

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Copy, RefreshCw, MessageCircle, MessageSquare, Zap } from "lucide-react";
import { automatedPatientCommunicationAssistant } from "@/ai/flows/automated-patient-communication-assistant";
import { useToast } from "@/hooks/use-toast";

export default function AICommunicationPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  
  const [formData, setFormData] = useState({
    patientName: "",
    patientHistory: "",
    visitDetails: "",
    appointmentDetails: "",
    communicationType: "resumen de visita" as any
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await automatedPatientCommunicationAssistant(formData);
      setResult(response.message);
      toast({
        title: "Mensaje Generado",
        description: "Comunicación creada con inteligencia artificial.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo procesar la solicitud.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    toast({ title: "Copiado", description: "Mensaje listo para usar." });
  };

  const shareToWhatsApp = () => {
    const encodedMessage = encodeURIComponent(result);
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Asistente de Comunicación IA</h2>
          <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
            <Zap size={14} className="text-primary" />
            Automatización inteligente para seguimiento de pacientes.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-white/5 bg-slate-900/40 rounded-2xl overflow-hidden">
          <CardHeader className="bg-white/2 border-b border-white/5 p-6">
            <CardTitle className="text-lg font-bold text-white">Parámetros del Paciente</CardTitle>
            <CardDescription className="text-xs">Defina el contexto para la generación del mensaje.</CardDescription>
          </CardHeader>
          <form onSubmit={handleGenerate}>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Paciente</Label>
                <input 
                  className="flex h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white focus:border-primary outline-none transition-all"
                  placeholder="Nombre completo" 
                  value={formData.patientName}
                  onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                  required 
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-primary uppercase">Tipo de Mensaje</Label>
                  <Select onValueChange={(val) => setFormData({...formData, communicationType: val as any})}>
                    <SelectTrigger className="h-11 bg-white/5 border-white/10 rounded-xl text-sm">
                      <SelectValue placeholder="Seleccionar..." />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-950 border-white/10">
                      <SelectItem value="resumen de visita">Resumen de Visita</SelectItem>
                      <SelectItem value="mensaje de seguimiento">Seguimiento</SelectItem>
                      <SelectItem value="recordatorio de cita">Recordatorio</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-primary uppercase">Cita Próxima</Label>
                  <input 
                    className="flex h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white focus:border-primary outline-none transition-all"
                    placeholder="Fecha y hora" 
                    value={formData.appointmentDetails}
                    onChange={(e) => setFormData({...formData, appointmentDetails: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-primary uppercase">Historial / Observaciones</Label>
                <Textarea 
                  className="min-h-[100px] bg-white/5 border-white/10 rounded-xl text-sm p-4 focus-visible:ring-primary"
                  value={formData.visitDetails}
                  onChange={(e) => setFormData({...formData, visitDetails: e.target.value})}
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="p-6 pt-0">
              <Button 
                type="submit" 
                className="w-full bg-primary font-bold h-11 rounded-xl gap-2 shadow-lg shadow-primary/10"
                disabled={loading}
              >
                {loading ? <RefreshCw className="animate-spin h-4 w-4" /> : <Sparkles size={18} />}
                {loading ? "Procesando..." : "Generar Comunicación"}
              </Button>
            </CardFooter>
          </form>
        </Card>

        <Card className="border-white/5 bg-slate-900/40 rounded-2xl overflow-hidden flex flex-col">
          <CardHeader className="bg-white/2 border-b border-white/5 p-6 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-bold text-white">Resultado Sugerido</CardTitle>
              <CardDescription className="text-xs">Previsualización del mensaje generado.</CardDescription>
            </div>
            {result && (
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={copyToClipboard} className="h-9 w-9 rounded-lg hover:bg-white/5">
                  <Copy size={16} className="text-primary" />
                </Button>
                <Button variant="ghost" size="icon" onClick={shareToWhatsApp} className="h-9 w-9 rounded-lg hover:bg-white/5">
                  <MessageCircle size={16} className="text-green-400" />
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent className="flex-1 p-8 flex flex-col items-center justify-center">
            {result ? (
              <div className="w-full bg-white/2 p-6 rounded-xl border border-white/5 italic text-sm text-slate-300 leading-relaxed">
                "{result}"
              </div>
            ) : (
              <div className="text-center opacity-20">
                <MessageSquare size={48} className="mx-auto mb-4" />
                <p className="text-xs font-bold uppercase tracking-widest">Esperando datos de entrada</p>
              </div>
            )}
          </CardContent>
          <CardFooter className="bg-white/2 p-4 border-t border-white/5 text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
            Motor de Lenguaje Sys360 AI
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
