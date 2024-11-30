"use client";
import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { Button } from "./ui/button";
import EmployeeForm from "./employee-form";
import { UserPlusIcon } from "lucide-react";

interface AddEmployeeButtonProps {
  userCanAddEmployee: boolean;
}

const AddEmployeeButton = ({ userCanAddEmployee }: AddEmployeeButtonProps) => {
  const [dialogIsOpen, setDialogIsOpen] = useState(false);

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="inline-block">
            <Button
              className="rounded-full font-bold"
              onClick={() => setDialogIsOpen(true)}
              disabled={!userCanAddEmployee}
            >
              Adicionar Funcionário
              <UserPlusIcon />
            </Button>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          {!userCanAddEmployee &&
            "Você atingiu o limite de funcionários. Atualize seu plano para adicionar mais."}
        </TooltipContent>
      </Tooltip>
      <EmployeeForm isOpen={dialogIsOpen} setIsOpen={setDialogIsOpen} />
    </TooltipProvider>
  );
};

export default AddEmployeeButton;
