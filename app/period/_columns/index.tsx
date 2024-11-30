"use client";
import { Badge } from "@/app/_components/ui/badge";
import { PeriodoAquisitivo } from "@prisma/client";
import { ColumnDef } from "@tanstack/react-table";
import {
  ShieldAlertIcon,
  ShieldCheckIcon,
  ShieldIcon,
  ShieldXIcon,
} from "lucide-react";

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
          return (
            <Badge className="flex w-44 justify-center bg-blue-500 bg-opacity-30 text-blue-500">
              <ShieldIcon size={15} className="mr-3" /> Aberto
            </Badge>
          );
        case "Fechado":
          return (
            <Badge className="flex w-44 justify-center bg-green-500 bg-opacity-30 text-green-500">
              <ShieldCheckIcon size={15} className="mr-3" />
              Fechado
            </Badge>
          );
        case "Vencido":
          return (
            <Badge className="flex w-44 justify-center bg-red-500 bg-opacity-30 text-red-500">
              <ShieldXIcon size={15} className="mr-3" /> Vencido
            </Badge>
          );
        case "Pendente":
          return (
            <Badge className="flex w-44 justify-center bg-yellow-500 bg-opacity-30 text-yellow-500">
              <ShieldAlertIcon size={15} className="mr-3" />
              Pendente
            </Badge>
          );
        default:
          return (
            <Badge className="flex w-44 justify-center bg-gray-500 bg-opacity-30 text-gray-500">
              Desconhecido
            </Badge>
          );
      }
    },
  },
];
