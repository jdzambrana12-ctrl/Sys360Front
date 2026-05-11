'use server';
/**
 * @fileOverview Un asistente de IA general para la clínica Sys360.
 *
 * - clinicAssistant - Una función para consultas generales y asistencia conversacional.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ClinicAssistantInputSchema = z.object({
  prompt: z.string().describe('La consulta o instrucción del usuario.'),
});
export type ClinicAssistantInput = z.infer<typeof ClinicAssistantInputSchema>;

const ClinicAssistantOutputSchema = z.object({
  response: z.string().describe('La respuesta generada por la IA.'),
});
export type ClinicAssistantOutput = z.infer<typeof ClinicAssistantOutputSchema>;

export async function clinicAssistant(input: ClinicAssistantInput): Promise<ClinicAssistantOutput> {
  return clinicAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'clinicAssistantPrompt',
  input: { schema: ClinicAssistantInputSchema },
  output: { schema: ClinicAssistantOutputSchema },
  prompt: `Eres el Asistente Maestro de Sys360, una clínica odontológica de alta tecnología en Nicaragua. 
  Tu tono es profesional, servicial y experto. 
  
  Tu objetivo es dar respuestas claras, útiles y precisas a cualquier consulta del personal clínico. 
  Puedes ayudar con:
  - Redacción de correos y mensajes.
  - Consejos sobre procedimientos dentales (siempre indicando que eres un asistente de IA y no sustituyes el criterio del doctor).
  - Organización de tareas y gestión de pacientes.
  - Atención al cliente y resolución de dudas administrativas.

  Si la respuesta requiere contacto con la clínica, usa el número: +505 78189040.

  Consulta del usuario: {{{prompt}}}`,
});

const clinicAssistantFlow = ai.defineFlow(
  {
    name: 'clinicAssistantFlow',
    inputSchema: ClinicAssistantInputSchema,
    outputSchema: ClinicAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('No se pudo generar una respuesta.');
    }
    return output;
  }
);
