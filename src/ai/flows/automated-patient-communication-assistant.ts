'use server';
/**
 * @fileOverview Un asistente de IA para generar comunicaciones personalizadas para los pacientes.
 *
 * - automatedPatientCommunicationAssistant - Una función que genera comunicaciones personalizadas para pacientes.
 * - AutomatedPatientCommunicationAssistantInput - El tipo de entrada para la función automatedPatientCommunicationAssistant.
 * - AutomatedPatientCommunicationAssistantOutput - El tipo de retorno para la función automatedPatientCommunicationAssistant.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AutomatedPatientCommunicationAssistantInputSchema = z.object({
  patientName: z.string().describe('El nombre completo del paciente.'),
  patientHistory: z.string().describe('Un resumen del historial médico relevante del paciente.'),
  visitDetails: z.string().describe('Los detalles de la última visita del paciente, incluyendo tratamientos realizados y recomendaciones.'),
  appointmentDetails: z.string().describe('Los detalles de la próxima cita del paciente, si aplica.'),
  communicationType: z
    .enum([
      'resumen de visita',
      'mensaje de seguimiento',
      'recordatorio de cita',
    ])
    .describe(
      'El tipo de comunicación que se debe generar: resumen de visita, mensaje de seguimiento o recordatorio de cita.'
    ),
});
export type AutomatedPatientCommunicationAssistantInput = z.infer<
  typeof AutomatedPatientCommunicationAssistantInputSchema
>;

const AutomatedPatientCommunicationAssistantOutputSchema = z.object({
  message: z.string().describe('El mensaje de comunicación personalizado generado para el paciente.'),
});
export type AutomatedPatientCommunicationAssistantOutput = z.infer<
  typeof AutomatedPatientCommunicationAssistantOutputSchema
>;

export async function automatedPatientCommunicationAssistant(
  input: AutomatedPatientCommunicationAssistantInput
): Promise<AutomatedPatientCommunicationAssistantOutput> {
  return automatedPatientCommunicationAssistantFlow(input);
}

const generatePatientCommunicationPrompt = ai.definePrompt({
  name: 'generatePatientCommunicationPrompt',
  input: { schema: AutomatedPatientCommunicationAssistantInputSchema },
  output: { schema: AutomatedPatientCommunicationAssistantOutputSchema },
  prompt: `Eres un asistente de IA para una clínica odontológica llamada Sys360. Tu tarea es generar comunicaciones personalizadas y profesionales para los pacientes. La comunicación debe ser amigable, clara y considerar el historial del paciente.

Información del Paciente:
Nombre: {{{patientName}}}
Historial Médico: {{{patientHistory}}}
Detalles de la Última Visita: {{{visitDetails}}}
Próxima Cita: {{{appointmentDetails}}}

Tipo de Comunicación Requerida: {{{communicationType}}}

Por favor, genera un mensaje de comunicación personalizado para el paciente basado en la información proporcionada y el tipo de comunicación solicitado. Si es un recordatorio de cita, incluye la fecha y hora. Si es un mensaje de seguimiento, haz referencia a la última visita y las recomendaciones. Si es un resumen de visita, sintetiza lo más importante.

Incluye el número de contacto de la clínica: +505 78189040.

Ejemplo:
{
  "message": "Hola [Nombre del paciente], esperamos que te encuentres bien. Queríamos recordarte que tu próxima cita en Sys360 es el [Fecha] a las [Hora]. Si tienes alguna pregunta, no dudes en contactarnos al +505 78189040. ¡Te esperamos!"
}

Genera la comunicación aquí, siguiendo el formato JSON con la clave 'message':`,
});

const automatedPatientCommunicationAssistantFlow = ai.defineFlow(
  {
    name: 'automatedPatientCommunicationAssistantFlow',
    inputSchema: AutomatedPatientCommunicationAssistantInputSchema,
    outputSchema: AutomatedPatientCommunicationAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await generatePatientCommunicationPrompt(input);
    if (!output) {
      throw new Error('No se pudo generar la comunicación del paciente.');
    }
    return output;
  }
);
