
"use client"

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Send, Copy, RefreshCw, MessageCircle, MessageSquare, Zap } from "lucide-react";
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
        description: "El asistente de IA ha creado la comunicación con éxito.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo generar el mensaje. Intente de nuevo.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    toast({
      title: "Copiado",
      description: "Mensaje copiado al portapapeles.",
    });
  };

  const shareToWhatsApp = () => {
    const encodedMessage = encodeURIComponent(result);
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-5xl font-headline font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-slate-300 to-pink-500 tracking-tight">
            Asistente IA
          </h2>
          <p className="text-orange-500/80 font-black uppercase text-[10px] tracking-[0.4em] flex items-center gap-2">
            <Zap size={14} className="text-orange-500" />
            GenKit Powered • Naranja y Plata
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-orange-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] overflow-hidden border-t-4 border-t-orange-500">
          <CardHeader className="p-8 border-b border-orange-500/10 bg-orange-500/5">
            <CardTitle className="text-white font-black text-2xl uppercase tracking-tighter">Detalles del Paciente</CardTitle>
            <CardDescription className="text-slate-400 font-bold italic">Contexto crítico para generación de mensajes precisos.</CardDescription>
          </CardHeader>
          <form onSubmit={handleGenerate}>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-orange-400 tracking-widest ml-1">Nombre Completo</Label>
                <input 
                  className="flex h-14 w-full rounded-2xl border border-orange-500/20 bg-black/60 px-6 py-2 text-white font-bold focus:border-orange-500 transition-all outline-none"
                  placeholder="Ej. Juan Pérez" 
                  value={formData.patientName}
                  onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                  required 
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-orange-400 tracking-widest ml-1">Tipo de Comunicación</Label>
                  <Select 
                    defaultValue="resumen de visita"
                    onValueChange={(val) => setFormData({...formData, communicationType: val as any})}
                  >
                    <SelectTrigger className="h-14 bg-black/60 border-orange-500/20 rounded-2xl text-white font-bold">
                      <SelectValue placeholder="Selecciona tipo" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-950 border-orange-500/20">
                      <SelectItem value="resumen de visita">Resumen de Visita</SelectItem>
                      <SelectItem value="mensaje de seguimiento">Seguimiento</SelectItem>
                      <SelectItem value="recordatorio de cita">Recordatorio</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase text-orange-400 tracking-widest ml-1">Próxima Cita</Label>
                  <input 
                    className="flex h-14 w-full rounded-2xl border border-orange-500/20 bg-black/60 px-6 py-2 text-white font-bold focus:border-orange-500 transition-all outline-none"
                    placeholder="Ej. 15 Oct, 10:00 AM" 
                    value={formData.appointmentDetails}
                    onChange={(e) => setFormData({...formData, appointmentDetails: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-orange-400 tracking-widest ml-1">Historial Odontológico</Label>
                <Textarea 
                  placeholder="Ej. Paciente con sensibilidad dental..."
                  className="min-h-[80px] bg-black/60 border-orange-500/20 rounded-2xl text-white font-bold p-6 focus-visible:ring-orange-500"
                  value={formData.patientHistory}
                  onChange={(e) => setFormData({...formData, patientHistory: e.target.value})}
                />
              </div>

              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase text-orange-400 tracking-widest ml-1">Detalles Última Visita</Label>
                <Textarea 
                  placeholder="Ej. Limpieza profunda y aplicación de flúor..."
                  className="min-h-[100px] bg-black/60 border-orange-500/20 rounded-2xl text-white font-bold p-6 focus-visible:ring-orange-500"
                  value={formData.visitDetails}
                  onChange={(e) => setFormData({...formData, visitDetails: e.target.value})}
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="p-8 pt-0">
              <Button 
                type="submit" 
                className="w-full bg-orange-500 hover:bg-orange-400 text-black font-black h-14 rounded-2xl gap-3 shadow-2xl shadow-orange-500/20 transition-all active:scale-95 uppercase text-xs tracking-widest"
                disabled={loading}
              >
                {loading ? <RefreshCw className="animate-spin h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
                {loading ? "Sincronizando con IA..." : "Generar Mensaje Profesional"}
              </Button>
            </CardFooter>
          </form>
        </Card>

        <div className="space-y-8">
          <Card className="border-pink-500/20 bg-slate-950/60 backdrop-blur-3xl shadow-3xl rounded-[2.5rem] overflow-hidden border-t-4 border-t-pink-500 h-full flex flex-col">
            <CardHeader className="p-8 border-b border-pink-500/10 bg-pink-500/5 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-white font-black text-2xl uppercase tracking-tighter">Mensaje Sugerido</CardTitle>
                <CardDescription className="text-pink-300 font-bold italic">Previsualización del motor Sys360 AI.</CardDescription>
              </div>
              {result && (
                <div className="flex gap-3">
                  <Button variant="outline" size="icon" onClick={copyToClipboard} className="h-12 w-12 border-pink-500/20 hover:bg-pink-500/20 rounded-xl text-pink-400">
                    <Copy className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={shareToWhatsApp} className="h-12 w-12 border-green-500/20 hover:bg-green-500/20 rounded-xl text-green-400">
                    <MessageCircle className="h-5 w-5" />
                  </Button>
                </div>
              )}
            </CardHeader>
            <CardContent className="flex-1 p-10 flex flex-col justify-center">
              {result ? (
                <div className="bg-pink-500/5 p-10 rounded-[2rem] border-2 border-dashed border-pink-500/20 relative group">
                  <p className="text-slate-200 text-lg leading-relaxed italic font-bold">"{result}"</p>
                  <div className="absolute -top-4 -left-4 bg-orange-500 p-2 rounded-xl text-black shadow-xl">
                    <Sparkles size={24} />
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-6 opacity-30">
                  <div className="mx-auto w-24 h-24 bg-pink-500/10 rounded-full flex items-center justify-center text-pink-500">
                    <MessageSquare size={48} />
                  </div>
                  <p className="text-sm font-black uppercase tracking-[0.3em] text-pink-300">Esperando parámetros del paciente...</p>
                </div>
              )}
            </CardContent>
            {result && (
              <CardFooter className="bg-black/40 p-6 border-t border-pink-500/10 flex items-center justify-between">
                <span className="text-[10px] text-pink-400 font-black uppercase tracking-widest">Sys360 AI Engine v2.5 Flash</span>
                <Button variant="ghost" className="text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-widest" onClick={() => setResult("")}>
                  Limpiar Salida
                </Button>
              </CardFooter>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
