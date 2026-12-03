import * as React from "react"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@cysys/ui/components/card"
import { Tabs, TabsList, TabsTrigger } from "@cysys/ui/components/tabs"

const ForecastPlot = React.lazy(() => import("./forecast-plot"))

export function ForecastChart() {
  const [range, setRange] = React.useState("72")

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Wet-bulb forecast</CardTitle>
        <CardDescription>
          Orange marks snowmaking windows: 5+ hours at or below 28°F.
        </CardDescription>
        <CardAction>
          <Tabs value={range} onValueChange={setRange}>
            <TabsList>
              <TabsTrigger value="24">24h</TabsTrigger>
              <TabsTrigger value="72">72h</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col px-2 sm:px-4">
        <React.Suspense
          fallback={<div className="min-h-64 flex-1" aria-hidden />}
        >
          <ForecastPlot range={range} />
        </React.Suspense>
      </CardContent>
    </Card>
  )
}
