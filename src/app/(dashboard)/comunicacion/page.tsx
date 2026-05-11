"use client"

import { useState, useRef, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sparkles, 
  Copy, 
  RefreshCw, 
  MessageCircle, 
  MessageSquare, 
  Zap, 
  Send, 
  User, 
  Bot,
  BrainCircuit
} from "lucide-react";
import { automatedPatientCommunicationAssistant } from "@/ai/flows/automated-patient-communication-assistant";
import { clinicAssistant } from "@/ai/flows/clinic-assistant";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function AICommunicationPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [result, setResult] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    patientName: "",
    patientHistory: "",
    visitDetails: "",
    appointmentDetails: "",
    communicationType: "resumen de visita" as any
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, chatLoading]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await automatedPatientCommunicationAssistant(formData);
      setResult(response.message);
      toast({
        title: "Mensaje Generado",
        description: "Comunicación creada con éxito.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo procesar la solicitud de IA.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userMessage = chatInput.trim();
    setChatMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setChatInput("");
    setChatLoading(true);

    try {
      const response = await clinicAssistant({ prompt: userMessage });
      setChatMessages(prev => [...prev, { role: 'assistant', content: response.response }]);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error de Conexión",
        description: "El asistente no pudo responder en este momento.",
      });
    } finally {
      setChatLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copiado", description: "Texto copiado al portapapeles." });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter">Centro de Inteligencia Sys360</h2>
          <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
            <BrainCircuit size={16} className="text-primary" />
            Asistente virtual especializado en gestión odontológica.
          </p>
        </div>
      </div>

      <Tabs defaultValue="chat" className="w-full">
        <TabsList className="bg-white/5 border border-white/5 p-1 rounded-xl mb-6">
          <TabsTrigger value="chat" className="px-8 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-black">
            Chat en Vivo
          </TabsTrigger>
          <TabsTrigger value="generator" className="px-8 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-black">
            Generador Estructurado
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chat">
          <Card className="border-white/5 bg-slate-900/40 rounded-3xl overflow-hidden flex flex-col h-[600px] shadow-2xl">
            <CardHeader className="bg-white/2 border-b border-white/5 p-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                  <Bot size={20} className="text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold text-white uppercase tracking-tight">Asistente Maestro</CardTitle>
                  <CardDescription className="text-[10px] font-bold text-primary uppercase">En línea • Procesamiento en tiempo real</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar" ref={scrollRef}>
              {chatMessages.length === 0 && !chatLoading && (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30 space-y-4">
                  <MessageSquare size={48} />
                  <p className="text-xs font-bold uppercase tracking-[0.2em]">Inicia una conversación para recibir respuestas inmediatas</p>
                </div>
              )}
              {chatMessages.map((msg, i) => (
                <div key={i} className={cn(
                  "flex w-full gap-3",
                  msg.role === 'user' ? "justify-end" : "justify-start"
                )}>
                  {msg.role === 'assistant' && (
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                      <Bot size={14} className="text-primary" />
                    </div>
                  )}
                  <div className={cn(
                    "max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                    msg.role === 'user' 
                      ? "bg-primary text-black font-semibold rounded-tr-none" 
                      : "bg-white/5 text-slate-300 border border-white/5 rounded-tl-none"
                  )}>
                    {msg.content}
                    {msg.role === 'assistant' && (
                      <div className="flex gap-4 mt-2 border-t border-white/5 pt-2">
                        <button 
                          onClick={() => copyToClipboard(msg.content)}
                          className="flex items-center gap-1 text-[10px] uppercase font-bold text-primary hover:text-white transition-colors"
                        >
                          <Copy size={10} /> Copiar
                        </button>
                      </div>
                    )}
                  </div>
                  {msg.role === 'user' && (
                    <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                      <User size={14} className="text-white" />
                    </div>
                  )}
                </div>
              ))}
              {chatLoading && (
                <div className="flex justify-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
                    <Bot size={14} className="text-primary" />
                  </div>
                  <div className="bg-white/5 border border-white/5 p-4 rounded-2xl rounded-tl-none flex gap-1">
                    <span className="h-1.5 w-1.5 bg-primary/50 rounded-full animate-bounce" />
                    <span className="h-1.5 w-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="h-1.5 w-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="p-4 bg-white/2 border-t border-white/5">
              <form onSubmit={handleChatSubmit} className="flex w-full gap-3">
                <input 
                  className="flex-1 h-12 bg-black/40 border border-white/10 rounded-2xl px-6 text-sm text-white focus:border-primary outline-none transition-all placeholder:text-slate-600"
                  placeholder="Escribe tu consulta o instrucción aquí..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  disabled={chatLoading}
                />
                <Button 
                  type="submit" 
                  disabled={chatLoading || !chatInput.trim()}
                  className="h-12 w-12 rounded-2xl bg-primary hover:bg-primary/90 text-black shadow-lg shadow-primary/20 transition-transform active:scale-95"
                >
                  <Send size={18} />
                </Button>
              </form>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="generator">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-white/5 bg-slate-900/40 rounded-3xl overflow-hidden shadow-xl">
              <CardHeader className="bg-white/2 border-b border-white/5 p-6">
                <CardTitle className="text-lg font-bold text-white uppercase">Generador de Mensajes</CardTitle>
                <CardDescription className="text-xs">Crea comunicaciones personalizadas para tus pacientes.</CardDescription>
              </CardHeader>
              <form onSubmit={handleGenerate}>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-primary uppercase ml-1">Nombre del Paciente</Label>
                    <input 
                      className="flex h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white focus:border-primary outline-none transition-all"
                      placeholder="Nombre completo" 
                      value={formData.patientName}
                      onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                      required 
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-bold text-primary uppercase ml-1">Tipo de Comunicación</Label>
                      <Select 
                        value={formData.communicationType} 
                        onValueChange={(val) => setFormData({...formData, communicationType: val as any})}
                      >
                        <SelectTrigger className="h-12 bg-white/5 border-white/10 rounded-2xl text-sm">
                          <SelectValue placeholder="Seleccionar..." />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-950 border-white/10 text-white">
                          <SelectItem value="resumen de visita">Resumen de Visita</SelectItem>
                          <SelectItem value="mensaje de seguimiento">Seguimiento</SelectItem>
                          <SelectItem value="recordatorio de cita">Recordatorio</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-bold text-primary uppercase ml-1">Próxima Cita (Opcional)</Label>
                      <input 
                        className="flex h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white focus:border-primary outline-none transition-all"
                        placeholder="Fecha y hora" 
                        value={formData.appointmentDetails}
                        onChange={(e) => setFormData({...formData, appointmentDetails: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-primary uppercase ml-1">Observaciones / Historial</Label>
                    <Textarea 
                      className="min-h-[120px] bg-white/5 border-white/10 rounded-2xl text-sm p-4 focus-visible:ring-primary"
                      placeholder="Detalles relevantes para personalizar el mensaje..."
                      value={formData.visitDetails}
                      onChange={(e) => setFormData({...formData, visitDetails: e.target.value})}
                      required
                    />
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-black font-bold h-12 rounded-2xl gap-2 shadow-lg shadow-primary/20 transition-all"
                    disabled={loading}
                  >
                    {loading ? <RefreshCw className="animate-spin h-4 w-4" /> : <Sparkles size={18} />}
                    {loading ? "PROCESANDO..." : "GENERAR CON IA"}
                  </Button>
                </CardFooter>
              </form>
            </Card>

            <Card className="border-white/5 bg-slate-900/40 rounded-3xl overflow-hidden flex flex-col shadow-xl">
              <CardHeader className="bg-white/2 border-b border-white/5 p-6 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-bold text-white uppercase">Borrador Generado</CardTitle>
                  <CardDescription className="text-xs">Listo para ser enviado vía WhatsApp o correo.</CardDescription>
                </div>
                {result && (
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => copyToClipboard(result)} className="h-10 w-10 rounded-xl hover:bg-white/10">
                      <Copy size={18} className="text-primary" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => {
                      const encodedMessage = encodeURIComponent(result);
                      window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
                    }} className="h-10 w-10 rounded-xl hover:bg-white/10">
                      <MessageCircle size={18} className="text-green-400" />
                    </Button>
                  </div>
                )}
              </CardHeader>
              <CardContent className="flex-1 p-8 flex flex-col items-center justify-center">
                {result ? (
                  <div className="w-full bg-white/2 p-6 rounded-2xl border border-white/5 italic text-sm text-slate-300 leading-relaxed shadow-inner animate-in zoom-in-95 duration-300">
                    "{result}"
                  </div>
                ) : (
                  <div className="text-center opacity-10 space-y-4">
                    <MessageSquare size={64} className="mx-auto" />
                    <p className="text-sm font-black uppercase tracking-[0.3em]">Esperando Datos</p>
                  </div>
                )}
              </CardContent>
              <CardFooter className="bg-white/2 p-4 border-t border-white/5 flex items-center justify-center gap-2">
                <Zap size={12} className="text-primary" />
                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Motor Sys360 AI Predictivo</span>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
