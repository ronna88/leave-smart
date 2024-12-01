"use client";
import EditVacationButton from "@/app/_components/edit-vacation-button";
import { Ferias, Funcionario, PeriodoAquisitivo } from "@prisma/client";
import { ColumnDef } from "@tanstack/react-table";

interface FeriasWithFuncionarioAndPeriodoAquisitivo extends Ferias {
  id: string;
  funcionarioId: string;
  dataInicio: Date;
  dataFim: Date;
  periodoAquisitivo: {
    id: string;
    dataInicio: Date;
    dataFim: Date;
  };
  funcionario: {
    id: string;
    name: string;
  };
  periodosAquisitivos: PeriodoAquisitivo[];
  employees: Funcionario[];
}

export const vacationColumns: ColumnDef<FeriasWithFuncionarioAndPeriodoAquisitivo>[] =
  [
    {
      accessorKey: "funcionarioId",
      header: "Funcionário",
      cell: ({ row: { original: ferias } }) => ferias.funcionario.name,
    },
    {
      accessorKey: "dataInicio",
      header: "Data de Início",
      cell: ({ row: { original: ferias } }) =>
        new Date(ferias.dataInicio).toLocaleDateString("pt-BR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }),
    },
    {
      accessorKey: "dataFim",
      header: "Data de Fim",
      cell: ({ row: { original: ferias } }) =>
        new Date(ferias.dataFim).toLocaleDateString("pt-BR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }),
    },
    {
      accessorKey: "periodoAquisitivoId",
      header: "Período Aquisitivo",
      cell: ({ row: { original: ferias } }) => {
        return `${new Date(
          ferias.periodoAquisitivo.dataInicio,
        ).toLocaleDateString("pt-BR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })} - ${new Date(ferias.periodoAquisitivo.dataFim).toLocaleDateString(
          "pt-BR",
          {
            day: "2-digit",
            month: "long",
            year: "numeric",
          },
        )}`;
      },
    },
    {
      accessorKey: "qtyDays",
      header: "Total de Dias",
      cell: ({ row: { original: ferias } }) => {
        const diffTime = Math.abs(
          new Date(ferias.dataFim).getTime() -
            new Date(ferias.dataInicio).getTime(),
        );
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24) + 1);
        return diffDays;
      },
    },
    {
      accessorKey: "vendida",
      header: "Férias Vendidas?",
      cell: ({ row: { original: ferias } }) => {
        return ferias.vendida ? "Sim" : "Não";
      },
    },
    {
      accessorKey: "actions",
      header: "Ações",
      cell: ({ row: { original: ferias } }) => {
        return (
          <div className="flex space-x-2">
            <EditVacationButton
              vacation={ferias}
              employees={ferias.employees}
              periodosAquisitivos={ferias.periodosAquisitivos}
            />
            <button>excluir</button>
          </div>
        );
      },
    },
  ];
