"use client";

import { Funcionario } from "@prisma/client";
import { Button } from "./ui/button";
import { PencilIcon } from "lucide-react";
import { useState } from "react";
import EmployeeForm from "./employee-form";

interface EditEmployeeButtonProps {
  employee: Funcionario;
}

const EditEmployeeButton = ({ employee }: EditEmployeeButtonProps) => {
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
      <EmployeeForm
        isOpen={dialogIsOpen}
        setIsOpen={setDialogIsOpen}
        employeeId={employee.id}
        defaultValues={{ ...employee }}
      />
    </>
  );
};

export default EditEmployeeButton;
