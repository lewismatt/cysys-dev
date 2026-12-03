import { Bar, BarChart, Cell, Line, LineChart, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@cysys/ui/components/chart"

import { last24, waterByDay } from "./data"

const wetBulbConfig = {
  wetBulb: { label: "Wet-bulb °F", color: "var(--muted-foreground)" },
} satisfies ChartConfig

const waterConfig = {
  gallons: { label: "Million gal", color: "var(--muted-foreground)" },
} satisfies ChartConfig

export function WetBulbSparkline() {
  return (
    <ChartContainer
      config={wetBulbConfig}
      className="aspect-auto h-14 w-full font-mono"
    >
      <LineChart
        data={last24}
        margin={{ top: 4, bottom: 4, left: 0, right: 0 }}
      >
        <YAxis hide domain={["dataMin - 1", "dataMax + 1"]} />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Line
          dataKey="wetBulb"
          type="monotone"
          stroke="var(--color-wetBulb)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  )
}

export function WeeklyWaterChart() {
  return (
    <ChartContainer
      config={waterConfig}
      className="aspect-auto h-14 w-full font-mono"
    >
      <BarChart
        data={waterByDay}
        margin={{ top: 4, bottom: 0, left: 0, right: 0 }}
      >
        <XAxis dataKey="day" hide />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="gallons" radius={3}>
          {waterByDay.map((_, i) => (
            <Cell
              key={i}
              fill={
                i === waterByDay.length - 1
                  ? "var(--primary)"
                  : "var(--muted-foreground)"
              }
              fillOpacity={i === waterByDay.length - 1 ? 1 : 0.35}
            />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
