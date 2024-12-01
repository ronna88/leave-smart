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
import { Funcionario, PeriodoAquisitivo } from "@prisma/client";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectContent,
} from "./ui/select";
import { ptBR } from "date-fns/locale";
import { Checkbox } from "./ui/checkbox";
import { useEffect, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { cn } from "../_lib/utils";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "./ui/calendar";
import { upsertVacation } from "../_actions/upsert-vacation";

interface VacationFormProps {
  isOpen: boolean;
  defaultValues?: FormSchema;
  vacationId?: string;
  setIsOpen: (open: boolean) => void;
  employees: Funcionario[];
  periodosAquisitivos: PeriodoAquisitivo[];
}

const formSchema = z.object({
  funcionarioId: z.string(),
  periodoAquisitivoId: z.string(),
  dataInicio: z.date(),
  dataFim: z.date(),
  observacao: z.string().optional(),
  vendida: z.boolean(),
});

type FormSchema = z.infer<typeof formSchema>;

const VacationForm = ({
  isOpen,
  defaultValues,
  vacationId,
  setIsOpen,
  employees,
  periodosAquisitivos,
}: VacationFormProps) => {
  const transformedDefaultValues = defaultValues
    ? {
        ...defaultValues,
        dataInicio: defaultValues.dataInicio
          ? new Date(defaultValues.dataInicio)
          : undefined,
        dataFim: defaultValues.dataFim
          ? new Date(defaultValues.dataFim)
          : undefined,
      }
    : undefined;
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: transformedDefaultValues ?? {
      funcionarioId: "",
      periodoAquisitivoId: "",
      dataInicio: undefined,
      dataFim: undefined,
      observacao: "",
      vendida: false,
    },
  });

  const [aquisitivosFuncionario, setAquisitivosFuncionario] = useState<
    PeriodoAquisitivo[]
  >([]);

  const onSubmit = async (data: FormSchema) => {
    console.log("submited");
    console.log(data);

    try {
      await upsertVacation({ ...data, id: vacationId });
      setIsOpen(false);
      form.reset();
    } catch (error) {
      console.error(error);
    }
  };

  const isUpdate = Boolean(vacationId);

  useEffect(() => {
    const aquisitivos = periodosAquisitivos.filter(
      (aquisitivo) => aquisitivo.funcionarioId === form.watch("funcionarioId"),
    );
    setAquisitivosFuncionario(aquisitivos);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.watch("funcionarioId"), periodosAquisitivos]);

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
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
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
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o período aquisitivo" />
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
                control={form.control}
                name="dataInicio"
                render={({ field }) => {
                  return (
                    <FormItem className="flex flex-col">
                      <FormLabel>Data de início</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground",
                              )}
                            >
                              {field.value
                                ? new Date(field.value).toLocaleDateString()
                                : "Selecione a data de fim"}{" "}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            locale={ptBR}
                            onSelect={field.onChange}
                            initialFocus
                            captionLayout="dropdown"
                            fromYear={new Date().getFullYear() - 10}
                            toYear={new Date().getFullYear() + 1}
                            styles={{
                              caption_dropdowns: {
                                display: "flex",
                                flexDirection: "row",
                                paddingLeft: "3px",
                              },
                              caption_label: {
                                display: "none",
                              },
                              dropdown_year: {
                                color: "grey",
                                padding: "3px",
                              },
                              dropdown_month: {
                                color: "grey",
                                padding: "3px",
                              },
                              dropdown: {
                                backgroundColor: "bg-primary-background",
                                borderRadius: "20px",
                                padding: "3px",
                                textTransform: "capitalize",
                              },
                            }}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  );
                }}
              />
              <FormField
                control={form.control}
                name="dataFim"
                render={({ field }) => {
                  return (
                    <FormItem className="flex flex-col">
                      <FormLabel>Data de Fim</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground",
                              )}
                            >
                              {field.value
                                ? new Date(field.value).toLocaleDateString()
                                : "Selecione a data de fim"}{" "}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            locale={ptBR}
                            onSelect={field.onChange}
                            initialFocus
                            captionLayout="dropdown"
                            fromYear={new Date().getFullYear() - 10}
                            toYear={new Date().getFullYear() + 1}
                            styles={{
                              caption_dropdowns: {
                                display: "flex",
                                flexDirection: "row",
                                paddingLeft: "3px",
                              },
                              caption_label: {
                                display: "none",
                              },
                              dropdown_year: {
                                color: "grey",
                                padding: "3px",
                              },
                              dropdown_month: {
                                color: "grey",
                                padding: "3px",
                              },
                              dropdown: {
                                backgroundColor: "bg-primary-background",
                                borderRadius: "20px",
                                padding: "3px",
                                textTransform: "capitalize",
                              },
                            }}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  );
                }}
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
                    <FormLabel className="mr-2">Férias Vendidas? </FormLabel>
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
