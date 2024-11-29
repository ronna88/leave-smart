"use client";
import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { Button } from "./ui/button";
import { CalendarPlusIcon } from "lucide-react";
import VacationForm from "./vacation-form";
import { Funcionario, PeriodoAquisitivo } from "@prisma/client";

interface AddVacationButtonProps {
  employees: Funcionario[];
  periodosAquisitivos: PeriodoAquisitivo[];
}

const AddVacationButton = ({
  employees,
  periodosAquisitivos,
}: AddVacationButtonProps) => {
  const [dialogIsOpen, setDialogIsOpen] = useState(false);

  return (
    <>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              className="rounded-full font-bold"
              onClick={() => setDialogIsOpen(true)}
            >
              Novo Registro
              <CalendarPlusIcon />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            Crie novos registros de Férias dos funcionários.
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <VacationForm
        isOpen={dialogIsOpen}
        setIsOpen={setDialogIsOpen}
        employees={employees}
        periodosAquisitivos={periodosAquisitivos}
      />
    </>
  );
};

export default AddVacationButton;
