"use client";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Ferias, Funcionario, PeriodoAquisitivo } from "@prisma/client";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectContent,
} from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import InputMask from "react-input-mask";
import { parse, isValid } from "date-fns";
import { useEffect, useState } from "react";

const formSchema = z.object({
  funcionarioId: z.string(),
  periodoAquisitivoId: z.string(),
  dataInicio: z.string().transform((v) => {
    const parsedDate = parse(v, "dd/MM/yyyy", new Date());
    return isValid(parsedDate) ? parsedDate : null;
  }),
  dataFim: z.string().transform((v) => {
    const parsedDate = parse(v, "dd/MM/yyyy", new Date());
    return isValid(parsedDate) ? parsedDate : null;
  }),
  observacao: z.string(),
});

type FormSchema = z.infer<typeof formSchema>;

interface VacationFormProps {
  isOpen: boolean;
  defaultValues?: FormSchema;
  id?: string;
  setIsOpen: (open: boolean) => void;
  employees: Funcionario[];
  ferias?: Ferias;
  periodosAquisitivos: PeriodoAquisitivo[];
}

const VacationForm = ({
  isOpen,
  defaultValues,
  id,
  setIsOpen,
  employees,
  ferias,
  periodosAquisitivos,
}: VacationFormProps) => {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: ferias
      ? { ...ferias, observacao: ferias.observacao ?? "" }
      : undefined,
  });
  const [aquisitivosFuncionario, setAquisitivosFuncionario] = useState<
    PeriodoAquisitivo[]
  >([]);

  const onSubmit = async (data: FormSchema) => {
    console.log(data);
  };

  const isUpdate = Boolean(id);

  console.log("isUpdate: ", isUpdate);
  console.log(defaultValues);

  useEffect(() => {
    if (form.watch("funcionarioId")) {
      const aquisitivos = periodosAquisitivos.filter(
        (aquisitivo) =>
          aquisitivo.funcionarioId === form.watch("funcionarioId"),
      );
      setAquisitivosFuncionario(aquisitivos);
    }
  }, [form.watch("funcionarioId")]);

  return (
    <>
      <Dialog
        open={isOpen}
        onOpenChange={(open) => {
          setIsOpen(open);
          if (!open) {
            form.reset();
          }
        }}
      >
        <DialogTrigger asChild></DialogTrigger>
        <DialogContent>
          <DialogTitle>Registrar novas Férias</DialogTitle>

          <Form {...form}>
            <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                name="funcionarioId"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Funcionário</FormLabel>
                    <FormControl>
                      <Select onValueChange={field.onChange}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione um funcionário" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {employees.map((employee: Funcionario) => (
                            <SelectItem
                              key={employee.id}
                              value={String(employee.id)}
                            >
                              {employee.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="periodoAquisitivoId"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ref. Período Aquisitivo</FormLabel>
                    <FormControl>
                      <Select onValueChange={field.onChange} defaultValue="-1">
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione um funcionário" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {aquisitivosFuncionario.map(
                            (periodosAquisitivo: PeriodoAquisitivo) => (
                              <SelectItem
                                key={periodosAquisitivo.id}
                                value={periodosAquisitivo.id.toString()}
                              >
                                {`${new Date(periodosAquisitivo.dataInicio).toLocaleDateString()} - ${new Date(periodosAquisitivo.dataFim).toLocaleDateString()}`}
                              </SelectItem>
                            ),
                          )}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="dataInicio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Data de Início</FormLabel>
                    <FormControl>
                      <InputMask
                        mask="99/99/9999"
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                      >
                        {(inputProps) => <Input {...inputProps} />}
                      </InputMask>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="dataFim"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Data de Fim</FormLabel>
                    <FormControl>
                      <InputMask
                        mask="99/99/9999"
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                      >
                        {(inputProps) => <Input {...inputProps} />}
                      </InputMask>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="observacao"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Observação</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="observacao"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Observação</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="vendida"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="mr-2">Período Vendido? </FormLabel>
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">
                {isUpdate ? "Atualizar" : "Adicionar"}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default VacationForm;
