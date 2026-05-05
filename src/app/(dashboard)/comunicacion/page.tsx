
"use client"

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Send, Copy, RefreshCw, MessageCircle, MessageSquare } from "lucide-react";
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
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary flex items-center gap-3">
            <Sparkles className="text-secondary" />
            Asistente de Comunicación IA
          </h2>
          <p className="text-muted-foreground">Genera mensajes personalizados y profesionales para tus pacientes automáticamente.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle>Detalles del Paciente</CardTitle>
            <CardDescription>Proporciona el contexto necesario para que la IA genere un mensaje preciso.</CardDescription>
          </CardHeader>
          <form onSubmit={handleGenerate}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre del Paciente</Label>
                <input 
                  id="name" 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Ej. Juan Pérez" 
                  value={formData.patientName}
                  onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                  required 
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tipo de Comunicación</Label>
                  <Select 
                    defaultValue="resumen de visita"
                    onValueChange={(val) => setFormData({...formData, communicationType: val as any})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="resumen de visita">Resumen de Visita</SelectItem>
                      <SelectItem value="mensaje de seguimiento">Seguimiento</SelectItem>
                      <SelectItem value="recordatorio de cita">Recordatorio de Cita</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Próxima Cita (Opcional)</Label>
                  <input 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Ej. 15 de Octubre, 10:00 AM" 
                    value={formData.appointmentDetails}
                    onChange={(e) => setFormData({...formData, appointmentDetails: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Historial Odontológico Relevante</Label>
                <Textarea 
                  placeholder="Ej. Paciente con sensibilidad dental, tratamiento de ortodoncia previo..."
                  className="min-h-[80px]"
                  value={formData.patientHistory}
                  onChange={(e) => setFormData({...formData, patientHistory: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label>Detalles de la Última Visita</Label>
                <Textarea 
                  placeholder="Ej. Se realizó limpieza profunda y aplicación de flúor. Se recomienda uso de hilo dental."
                  className="min-h-[100px]"
                  value={formData.visitDetails}
                  onChange={(e) => setFormData({...formData, visitDetails: e.target.value})}
                  required
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-12 gap-2"
                disabled={loading}
              >
                {loading ? <RefreshCw className="animate-spin h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
                {loading ? "Generando Mensaje..." : "Generar Comunicación con IA"}
              </Button>
            </CardFooter>
          </form>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-lg bg-white h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
              <div>
                <CardTitle className="text-lg">Mensaje Sugerido</CardTitle>
                <CardDescription>Previsualización del contenido generado.</CardDescription>
              </div>
              {result && (
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={copyToClipboard} title="Copiar">
                    <Copy className="h-4 w-4 text-primary" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={shareToWhatsApp} title="Enviar vía WhatsApp">
                    <MessageCircle className="h-4 w-4 text-green-500" />
                  </Button>
                </div>
              )}
            </CardHeader>
            <CardContent className="flex-1 p-6 flex flex-col justify-center">
              {result ? (
                <div className="bg-accent/30 p-6 rounded-2xl border border-dashed border-primary/20 relative">
                  <p className="text-foreground leading-relaxed italic">"{result}"</p>
                  <div className="absolute -top-3 -left-3 bg-secondary p-1 rounded-lg text-primary">
                    <Sparkles size={16} />
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4 opacity-50">
                  <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                    <MessageSquare size={32} />
                  </div>
                  <p className="text-sm font-medium">Completa el formulario de la izquierda para generar una comunicación personalizada.</p>
                </div>
              )}
            </CardContent>
            {result && (
              <CardFooter className="bg-muted/50 p-4 border-t flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">Powered by Sys360 AI Engine</span>
                <Button variant="ghost" className="text-xs h-8 text-primary font-bold hover:bg-primary/5" onClick={() => setResult("")}>
                  Limpiar
                </Button>
              </CardFooter>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
