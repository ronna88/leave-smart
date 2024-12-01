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
import { upsertEmployee } from "../_actions/upsert-employee";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { cn } from "../_lib/utils";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "./ui/calendar";
import { ptBR } from "date-fns/locale";

const formSchema = z.object({
  name: z.string().trim().min(1, { message: "Nome é obrigatório" }),
  cpf: z.string(),
  dataAdmissao: z.preprocess(
    (arg) => {
      if (typeof arg === "string" || arg instanceof Date) {
        return new Date(arg);
      }
      return arg;
    },
    z.date({ required_error: "Data de admissão é obrigatória" }),
  ),
});

type FormSchema = z.infer<typeof formSchema>;

interface EmployeeFormProps {
  isOpen: boolean;
  defaultValues?: FormSchema;
  id?: string;
  setIsOpen: (open: boolean) => void;
}

const EmployeeForm = ({
  isOpen,
  defaultValues,
  id,
  setIsOpen,
}: EmployeeFormProps) => {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: defaultValues ?? {
      name: "Funcionário 00",
      cpf: "000.000.000-00",
      dataAdmissao: new Date(),
    },
  });

  const onSubmit = async (data: FormSchema) => {
    try {
      await upsertEmployee({ ...data, id });
      setIsOpen(false);
      form.reset();
    } catch (error) {
      console.error(error);
    }
  };

  const isUpdate = Boolean(id);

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
          <DialogTitle>Dados da Empresa</DialogTitle>

          <Form {...form}>
            <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome</FormLabel>
                    <FormControl>
                      <Input placeholder="Nome" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="cpf"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CPF</FormLabel>
                    <FormControl>
                      <Input placeholder="CPF" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dataAdmissao"
                render={({ field }) => {
                  return (
                    <FormItem className="flex flex-col">
                      <FormLabel>Data de Admissão</FormLabel>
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

export default EmployeeForm;
