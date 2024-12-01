"use client";

import { Ferias, Funcionario, PeriodoAquisitivo } from "@prisma/client";
import { Button } from "./ui/button";
import { PencilIcon } from "lucide-react";
import { useState } from "react";
import VacationForm from "./vacation-form";

interface EditVacationButtonProps {
  vacation: Ferias;
  employees: Funcionario[];
  periodosAquisitivos: PeriodoAquisitivo[];
}

const EditVacationButton = ({
  vacation,
  employees,
  periodosAquisitivos,
}: EditVacationButtonProps) => {
  const [dialogIsOpen, setDialogIsOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="text-primary-foreground"
        onClick={() => setDialogIsOpen(true)}
      >
        <PencilIcon />
      </Button>
      <VacationForm
        isOpen={dialogIsOpen}
        setIsOpen={setDialogIsOpen}
        defaultValues={{
          ...vacation,
          observacao: vacation.observacao ?? undefined,
        }}
        vacationId={vacation.id}
        employees={employees}
        periodosAquisitivos={periodosAquisitivos}
      />
    </>
  );
};

export default EditVacationButton;
