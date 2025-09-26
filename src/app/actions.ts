'use server';

import {
  generateHealthAdvice,
  type HealthAdviceInput,
  type HealthAdviceOutput,
} from '@/ai/flows/personalized-health-advice';

export async function getAiHealthAdvice(
  input: HealthAdviceInput
): Promise<{ success: true; data: HealthAdviceOutput } | { success: false; error: string }> {
  try {
    const result = await generateHealthAdvice(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('AI health advice generation failed:', error);
    return { success: false, error: 'An unexpected error occurred while generating health advice. Please try again later.' };
  }
}
