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
  context: z.string().optional().describe('Contexto adicional opcional.'),
});

const ClinicAssistantOutputSchema = z.object({
  response: z.string().describe('La respuesta generada por la IA.'),
});

export async function clinicAssistant(input: { prompt: string; context?: string }) {
  return clinicAssistantFlow(input);
}

const clinicAssistantFlow = ai.defineFlow(
  {
    name: 'clinicAssistantFlow',
    inputSchema: ClinicAssistantInputSchema,
    outputSchema: ClinicAssistantOutputSchema,
  },
  async (input) => {
    const { text } = await ai.generate({
      system: `Eres el Asistente Maestro de Sys360, una clínica odontológica de alta tecnología en Nicaragua. 
      Tu tono es profesional, servicial y experto. 
      Puedes ayudar con redacción de correos, consejos sobre procedimientos dentales (aclarando que no sustituyes al doctor), 
      organización de tareas clínicas y atención al cliente. 
      Siempre mencionas el contacto de la clínica si es necesario: +505 78189040.`,
      prompt: input.prompt,
    });

    return { response: text };
  }
);
