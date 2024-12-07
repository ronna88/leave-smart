"use client";

import { Pie, PieChart } from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/app/_components/ui/chart";

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  total: {
    label: "Total",
  },
  vencidos: {
    label: "Vencidos ",
    color: "hsl(var(--chart-1))",
  },
  abertos: {
    label: "Abertos ",
    color: "hsl(var(--chart-2))",
  },
  pendentes: {
    label: "Pendentes ",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig;

interface PieChartComponentProps {
  totalVencidos: number;
  totalAbertos: number;
  totalPendentes: number;
  totalPeriodosAquisivitivos: number;
}

const PieChartComponent = ({
  totalVencidos,
  totalAbertos,
  totalPendentes,
  totalPeriodosAquisivitivos,
}: PieChartComponentProps) => {
  const proporcaoVencidos =
    Number((totalVencidos / totalPeriodosAquisivitivos).toFixed(2)) * 100;
  const proporcaoAbertos =
    Number((totalAbertos / totalPeriodosAquisivitivos).toFixed(2)) * 100;
  const proporcaoPendentes =
    Number((totalPendentes / totalPeriodosAquisivitivos).toFixed(2)) * 100;

  const chartData = [
    {
      status: "vencidos",
      total: proporcaoVencidos,
      fill: "var(--color-vencidos)",
    },
    {
      status: "abertos",
      total: proporcaoAbertos,
      fill: "var(--color-abertos)",
    },
    {
      status: "pendentes",
      total: proporcaoPendentes,
      fill: "var(--color-pendentes)",
    },
  ];

  return (
    <Card className="flex max-h-80 min-h-80 flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Proporção de Status</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie data={chartData} dataKey="total" nameKey="status" />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default PieChartComponent;
