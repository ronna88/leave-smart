"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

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
  vencidos: {
    label: "Vencidos",
    color: "hsl(var(--chart-1))",
  },
  pendentes: {
    label: "Pendentes",
    color: "hsl(var(--chart-5))",
  },
  abertos: {
    label: "Abertos",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

interface BarChartComponentProps {
  totalFuncionariosComFeriasVencidas: number;
  totalFuncionariosComFeriasPendentes: number;
  totalFuncionariosComFeriasAbertas: number;
}

const BarChartComponent: React.FC<BarChartComponentProps> = ({
  totalFuncionariosComFeriasVencidas,
  totalFuncionariosComFeriasPendentes,
  totalFuncionariosComFeriasAbertas,
}) => {
  const chartData = [
    {
      vencidos: totalFuncionariosComFeriasVencidas,
      pendentes: totalFuncionariosComFeriasPendentes,
      abertos: totalFuncionariosComFeriasAbertas,
    },
  ];
  return (
    <Card className="flex max-h-80 w-full min-w-80 flex-col">
      <CardHeader>
        <CardTitle>Distribuição por Status</CardTitle>
      </CardHeader>
      <CardContent className="py-1">
        <ChartContainer
          config={chartConfig}
          style={{ width: "100%", height: "80%" }}
        >
          <BarChart
            accessibilityLayer
            width={300} // Define a largura do gráfico
            height={150} // Define a altura do gráfico
            data={chartData}
            barCategoryGap="20%" // Reduz o espaço entre as barras
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="status"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.toLocaleString()}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="vencidos" fill="var(--color-vencidos)" radius={8} />
            <Bar dataKey="pendentes" fill="var(--color-pendentes)" radius={8} />
            <Bar dataKey="abertos" fill="var(--color-abertos)" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
export default BarChartComponent;
