"use client"

import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const chartData = [
    { name: 'Underweight', range: 18.5, color: 'hsl(210, 80%, 70%)' },
    { name: 'Normal', range: 24.9, color: 'hsl(147, 70%, 50%)' },
    { name: 'Overweight', range: 29.9, color: 'hsl(45, 90%, 60%)' },
    { name: 'Obese', range: 40, color: 'hsl(0, 80%, 70%)' },
];

interface BmiChartProps {
  bmi: number;
  category: string;
}

export function BmiChart({ bmi, category }: BmiChartProps) {
  return (
    <Card className="shadow-lg flex flex-col">
      <CardHeader>
        <CardTitle>BMI Visualization</CardTitle>
        <CardDescription>Your BMI relative to standard categories.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 min-h-[18rem]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis domain={[0, 45]} unit=" BMI" tickLine={false} axisLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip
              cursor={{ fill: 'hsl(var(--muted))' }}
              contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                  boxShadow: 'hsl(var(--shadow-lg))'
              }}
              labelStyle={{
                color: 'hsl(var(--foreground))'
              }}
              itemStyle={{
                fontWeight: 'bold',
              }}
              labelFormatter={(label, payload) => payload[0]?.payload.name}
              formatter={(value) => [`Up to ${value}`, 'BMI Range']}
            />
            <Bar dataKey="range" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.name === category ? 'hsl(var(--foreground))' : 'transparent'} strokeWidth={2} />
              ))}
            </Bar>
            {bmi && (
              <ReferenceLine y={bmi} stroke="hsl(var(--primary))" strokeWidth={2}>
                <ReferenceLine.Label
                  value={`Your BMI: ${bmi.toFixed(1)}`}
                  position="right"
                  fill="hsl(var(--primary))"
                  fontSize={14}
                  fontWeight="bold"
                />
              </ReferenceLine>
            )}
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
