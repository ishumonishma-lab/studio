'use server';

/**
 * @fileOverview Generates personalized health advice based on the user's BMI.
 *
 * - generateHealthAdvice - A function that generates health advice based on the BMI.
 * - HealthAdviceInput - The input type for the generateHealthAdvice function.
 * - HealthAdviceOutput - The return type for the generateHealthAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HealthAdviceInputSchema = z.object({
  bmi: z.number().describe('The Body Mass Index (BMI) of the user.'),
});
export type HealthAdviceInput = z.infer<typeof HealthAdviceInputSchema>;

const HealthAdviceOutputSchema = z.object({
  advice: z.string().describe('Personalized health and lifestyle advice based on the BMI.'),
  caveat: z.string().optional().describe('A caveat or disclaimer, especially for extreme BMI values.'),
});
export type HealthAdviceOutput = z.infer<typeof HealthAdviceOutputSchema>;

export async function generateHealthAdvice(input: HealthAdviceInput): Promise<HealthAdviceOutput> {
  return generateHealthAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'healthAdvicePrompt',
  input: {schema: HealthAdviceInputSchema},
  output: {schema: HealthAdviceOutputSchema},
  prompt: `You are a health and wellness advisor. Based on the provided BMI, generate personalized health and lifestyle advice.  If the BMI is less than 18.5 or greater than 30, also include a caveat suggesting consultation with a healthcare professional.

BMI: {{{bmi}}}
`,
});

const generateHealthAdviceFlow = ai.defineFlow(
  {
    name: 'generateHealthAdviceFlow',
    inputSchema: HealthAdviceInputSchema,
    outputSchema: HealthAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
