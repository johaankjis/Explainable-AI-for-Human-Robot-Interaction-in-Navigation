"use client"

import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

const pathEfficiencyData = [
  { time: "0s", baseline: 100, imitation: 100 },
  { time: "2s", baseline: 95, imitation: 110 },
  { time: "4s", baseline: 92, imitation: 118 },
  { time: "6s", baseline: 88, imitation: 125 },
  { time: "8s", baseline: 85, imitation: 128 },
  { time: "10s", baseline: 82, imitation: 128 },
]

const collisionData = [
  { environment: "Open", baseline: 5, imitation: 2 },
  { environment: "Moderate", baseline: 15, imitation: 8 },
  { environment: "Cluttered", baseline: 35, imitation: 21 },
  { environment: "Dense", baseline: 48, imitation: 28 },
]

export function SimulationVisualization() {
  return (
    <section className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-semibold text-foreground">Simulation Results</h3>
        <p className="text-muted-foreground">Multi-agent navigation performance across different environments</p>
      </div>
      <Card className="p-6">
        <Tabs defaultValue="efficiency" className="space-y-6">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="efficiency">Path Efficiency</TabsTrigger>
            <TabsTrigger value="collisions">Collision Rates</TabsTrigger>
          </TabsList>
          <TabsContent value="efficiency" className="space-y-4">
            <div className="space-y-2">
              <h4 className="text-lg font-medium text-foreground">Path Efficiency Over Time</h4>
              <p className="text-sm text-muted-foreground">Comparison of baseline vs imitation learning approach</p>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={pathEfficiencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="baseline"
                  stroke="hsl(var(--muted-foreground))"
                  strokeWidth={2}
                  name="Baseline"
                />
                <Line
                  type="monotone"
                  dataKey="imitation"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  name="Imitation Learning"
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>
          <TabsContent value="collisions" className="space-y-4">
            <div className="space-y-2">
              <h4 className="text-lg font-medium text-foreground">Collision Rates by Environment</h4>
              <p className="text-sm text-muted-foreground">Performance across varying complexity levels</p>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={collisionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="environment" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="baseline"
                  stackId="1"
                  stroke="hsl(var(--muted-foreground))"
                  fill="hsl(var(--muted-foreground))"
                  fillOpacity={0.3}
                  name="Baseline"
                />
                <Area
                  type="monotone"
                  dataKey="imitation"
                  stackId="2"
                  stroke="hsl(var(--chart-2))"
                  fill="hsl(var(--chart-2))"
                  fillOpacity={0.3}
                  name="Imitation Learning"
                />
              </AreaChart>
            </ResponsiveContainer>
          </TabsContent>
        </Tabs>
      </Card>
    </section>
  )
}
