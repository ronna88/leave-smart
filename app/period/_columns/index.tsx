"use client";
import { Badge } from "@/app/_components/ui/badge";
import { PeriodoAquisitivo } from "@prisma/client";
import { ColumnDef } from "@tanstack/react-table";

interface PeriodoAquisitivoWithFuncionario extends PeriodoAquisitivo {
  id: string;
  funcionarioId: string;
  dataInicio: Date;
  dataFim: Date;
  diasTotais: number;
  diasUsados: number;
  diasDisponiveis: number;
  status: string;
  funcionario: {
    id: string;
    name: string;
  };
}

export const periodColumns: ColumnDef<PeriodoAquisitivoWithFuncionario>[] = [
  {
    accessorKey: "funcionarioId",
    header: "ID do Funcionário",
    cell: ({ row: { original: periodo } }) => periodo.funcionario.name,
  },
  {
    accessorKey: "dataInicio",
    header: "Data de Início",
    cell: ({ row: { original: periodo } }) =>
      new Date(periodo.dataInicio).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
  },
  {
    accessorKey: "dataFim",
    header: "Data de Fim",
    cell: ({ row: { original: periodo } }) =>
      new Date(periodo.dataFim).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
  },
  {
    accessorKey: "diasDisponiveis",
    header: "Dias Disponíveis",
  },
  {
    accessorKey: "diasUsados",
    header: "Dias Usados",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row: { original: periodo } }) => {
      switch (periodo.status) {
        case "Aberto":
          return <Badge className="bg-blue-500">Aberto</Badge>;
        case "Fechado":
          return <Badge className="bg-green-500">Fechado</Badge>;
        case "Vencido":
          return <Badge className="bg-red-500">Vencido</Badge>;
        case "Pendente":
          return <Badge className="bg-yellow-500">Pendente</Badge>;
        default:
          return <Badge className="bg-gray-500">Desconhecido</Badge>;
      }
    },
  },
];
