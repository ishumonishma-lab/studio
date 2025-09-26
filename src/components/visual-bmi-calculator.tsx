"use client"

import { useState, useEffect, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Scale, Ruler, Calculator, Sparkles, AlertTriangle } from "lucide-react"

import { getAiHealthAdvice } from "@/app/actions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/hooks/use-toast"
import { BmiChart } from "@/components/bmi-chart"
import { cn } from "@/lib/utils"

const formSchema = z.object({
  weight: z.coerce.number({ invalid_type_error: "Please enter a valid number." }).positive("Weight must be positive.").min(1, "Weight is required."),
  height: z.coerce.number({ invalid_type_error: "Please enter a valid number." }).positive("Height must be positive.").min(50, "Height must be at least 50cm."),
});

type BmiResult = {
  bmi: number;
  category: string;
  color: string;
};

export function VisualBmiCalculator() {
  const [isAiPending, startAiTransition] = useTransition();
  const [bmiResult, setBmiResult] = useState<BmiResult | null>(null);
  const [aiAdvice, setAiAdvice] = useState<{ advice: string; caveat?: string } | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      weight: "" as unknown as number,
      height: "" as unknown as number,
    },
    mode: "onChange",
  });

  useEffect(() => {
    try {
      const storedWeight = localStorage.getItem('bmi_weight');
      const storedHeight = localStorage.getItem('bmi_height');
      if (storedWeight) {
        form.setValue('weight', Number(storedWeight), { shouldValidate: true });
      }
      if (storedHeight) {
        form.setValue('height', Number(storedHeight), { shouldValidate: true });
      }
    } catch (error) {
      console.warn("Could not access localStorage. State will not be persisted.");
    }
  }, [form]);

  useEffect(() => {
    const subscription = form.watch((value) => {
      try {
        if (value.weight && form.formState.errors.weight === undefined) {
          localStorage.setItem('bmi_weight', String(value.weight));
        }
        if (value.height && form.formState.errors.height === undefined) {
          localStorage.setItem('bmi_height', String(value.height));
        }
      } catch (error) {
         console.warn("Could not access localStorage. State will not be persisted.");
      }
    });
    return () => subscription.unsubscribe();
  }, [form, form.watch]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const heightInMeters = values.height / 100;
    const bmi = values.weight / (heightInMeters * heightInMeters);

    let category = "";
    let color = "";

    if (bmi < 18.5) {
      category = "Underweight";
      color = "text-blue-500";
    } else if (bmi < 25) {
      category = "Normal weight";
      color = "text-green-600";
    } else if (bmi < 30) {
      category = "Overweight";
      color = "text-yellow-500";
    } else {
      category = "Obese";
      color = "text-red-500";
    }

    setBmiResult({ bmi, category, color });
    setAiAdvice(null);
    
    startAiTransition(async () => {
      const result = await getAiHealthAdvice({ bmi });
      if (result.success) {
        setAiAdvice(result.data);
      } else {
        toast({
          variant: "destructive",
          title: "AI Error",
          description: result.error,
        });
      }
    });
    
    const resultsElement = document.getElementById("results-container");
    if(resultsElement) {
      setTimeout(() => {
        resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Calculator className="text-primary"/>
            BMI Calculator
          </CardTitle>
          <CardDescription>Enter your weight and height to calculate your BMI.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><Scale size={16}/> Weight (kg)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 70" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="height"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><Ruler size={16}/> Height (cm)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 175" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" className="w-full" size="lg" disabled={!form.formState.isValid}>
                Calculate BMI
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div id="results-container" className={cn("space-y-8 transition-opacity duration-500", bmiResult ? "opacity-100" : "opacity-0 h-0 overflow-hidden")}>
        {bmiResult && (
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in-0 zoom-in-95 duration-500">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Your Result</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-2">
                <p className="text-7xl font-bold tracking-tighter">{bmiResult.bmi.toFixed(1)}</p>
                <p className={cn("text-xl font-semibold", bmiResult.color)}>{bmiResult.category}</p>
              </CardContent>
            </Card>

            <BmiChart bmi={bmiResult.bmi} category={bmiResult.category} />
          </div>
        )}

        <Card className="shadow-lg animate-in fade-in-0 zoom-in-95 duration-500 delay-150">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Sparkles className="text-primary"/>
              AI-Powered Health Advice
            </CardTitle>
            <CardDescription>Personalized tips based on your BMI. Generated by AI.</CardDescription>
          </CardHeader>
          <CardContent>
            {isAiPending ? (
              <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2 mt-4" />
              </div>
            ) : (
              aiAdvice && (
                <div className="space-y-4">
                  <p className="text-foreground/90 leading-relaxed">{aiAdvice.advice}</p>
                  {aiAdvice.caveat && (
                    <div className="mt-4 p-4 rounded-lg bg-accent/20 border border-accent/50 text-accent-foreground flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 mt-0.5 shrink-0"/>
                      <p className="font-medium text-sm">{aiAdvice.caveat}</p>
                    </div>
                  )}
                </div>
              )
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
