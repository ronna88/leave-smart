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
import { upsertCompany } from "../_actions/upsert-company";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog";

const formSchema = z.object({
  name: z.string(),
  cnpj: z.string(),
  address: z.string(),
  phone: z.string(),
  email: z.string(),
});

type FormSchema = z.infer<typeof formSchema>;

type Empresa = {
  name: string;
  cnpj: string;
  address: string;
  phone: string;
  email: string;
};

interface CompanyFormProps {
  company?: Empresa | null;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSuccess: () => void;
  onError: (message: string) => void;
}

const CompanyForm = ({
  company,
  isOpen,
  setIsOpen,
  onSuccess,
  onError,
}: CompanyFormProps) => {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: company || {
      name: "Empresa X",
      cnpj: "00.000.000/0000-00",
      address: "Rua X, 123 - Bairro Y, Cidade Z - SP",
      phone: "(00) 0000-0000",
      email: "a@b.com",
    },
  });

  const isUpdate = Boolean(company);

  const onSubmit = async (data: FormSchema) => {
    try {
      await upsertCompany({ ...data });
      setIsOpen(false);
      form.reset();
      onSuccess();
    } catch (error) {
      console.log(error);
      if (
        error instanceof Error &&
        error.message.includes("Unique constraint failed on the fields:")
      ) {
        const e = error.message.split("(`")[1].split("`")[0];
        onError(
          "Erro: " + e.toLocaleUpperCase() + " já cadastrado em nosso sistema",
        );
      } else {
        onError("Ocorreu um erro ao salvar os dados");
      }
    }
  };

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
                name="cnpj"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CNPJ</FormLabel>
                    <FormControl>
                      <Input placeholder="CNPJ" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Endereço</FormLabel>
                    <FormControl>
                      <Input placeholder="Endereço" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telefone</FormLabel>
                    <FormControl>
                      <Input placeholder="Telefone" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Email" {...field} />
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

export default CompanyForm;
