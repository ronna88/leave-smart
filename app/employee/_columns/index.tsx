"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Funcionario } from "@prisma/client";
import EditEmployeeButton from "@/app/_components/edit-employee-button";
import DeleteEmployeeButton from "@/app/_components/delete-employee-button";

export const employeeColumns: ColumnDef<Funcionario>[] = [
  {
    accessorKey: "name",
    header: "Nome",
  },
  {
    accessorKey: "cpf",
    header: "CPF",
  },
  {
    accessorKey: "dataAdmissao",
    header: "Data de Admissão",
    cell: ({ row: { original: funcionario } }) =>
      new Date(funcionario.dataAdmissao).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
  },
  {
    accessorKey: "actions",
    header: "Ações",
    cell: ({ row: { original: funcionario } }) => {
      return (
        <div className="space-x-1">
          <EditEmployeeButton employee={funcionario} />
          <DeleteEmployeeButton employeeId={funcionario.id} />
        </div>
      );
    },
  },
];
