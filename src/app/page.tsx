import { HeartPulse } from 'lucide-react';
import { VisualBmiCalculator } from '@/components/visual-bmi-calculator';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-4xl space-y-8">
        <header className="text-center">
        <div className="inline-flex items-center gap-3 mb-2 text-primary">
            <HeartPulse className="h-10 w-10" />
            <h1 className="font-headline text-4xl md:text-5xl font-light tracking-tight">
              Visual <span className="font-bold">BMI</span>
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            An intelligent BMI calculator with AI-powered health insights.
          </p>
        </header>

        <VisualBmiCalculator />

        <footer className="text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Visual BMI. All rights reserved.</p>
          <p className="mt-1">
            This tool does not provide medical advice. Always consult with a healthcare professional for health concerns.
          </p>
        </footer>
      </div>
    </main>
  );
}
