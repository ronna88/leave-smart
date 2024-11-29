import { toast } from "sonner";
import { Button } from "./ui/button";
import { TrashIcon } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { deleteEmployee } from "../_actions/delete-employee";

interface DeleteEmployeeButtonProps {
  employeeId: number;
}

const DeleteEmployeeButton = ({ employeeId }: DeleteEmployeeButtonProps) => {
  const handleConfirmDeleteClick = async () => {
    try {
      await deleteEmployee({ employeeId });
      toast.success("Funcionário deletado com sucesso");
    } catch (error) {
      toast.error("Erro ao deletar funcionário");
      console.error(error);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-primary-foreground"
          onClick={handleConfirmDeleteClick}
        >
          <TrashIcon />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Você deseja realmente deletar esse funcionário?
          </AlertDialogTitle>
          <AlertDialogDescription>
            Essa ação não poderá ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction onClick={handleConfirmDeleteClick}>
            Continuar
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
export default DeleteEmployeeButton;
