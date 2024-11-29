"use client";
import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { Button } from "./ui/button";
import CompanyForm from "./companyform";

type Empresa = {
  name: string;
  cnpj: string;
  address: string;
  phone: string;
  email: string;
};
interface AddCompanyButtonProps {
  company: Empresa | null;
}

const AddCompanyButton = ({ company }: AddCompanyButtonProps) => {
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
              Editar
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            Editar abre um formulário para adicionar ou editar dados da empresa.
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <CompanyForm
        isOpen={dialogIsOpen}
        setIsOpen={setDialogIsOpen}
        company={company}
      />
    </>
  );
};

export default AddCompanyButton;
