import { redirect } from "next/navigation";
import Navbar from "../_components/navbar";
import { auth } from "@clerk/nextjs/server";
import { Card, CardContent } from "../_components/ui/card";
import { db } from "../_lib/prisma";
import AddCompanyButton from "../_components/add-company-button";

const CompanyPage = async () => {
  const { userId } = await auth();
  if (!userId) {
    redirect("/login");
  }

  type Empresa = {
    name: string;
    cnpj: string;
    address: string;
    phone: string;
    email: string;
  };

  const empresa: Empresa | null = await db.empresa.findFirst({
    where: { userId },
    select: {
      name: true,
      cnpj: true,
      address: true,
      phone: true,
      email: true,
    },
  });

  return (
    <>
      <Navbar />
      <div className="flex flex-col space-y-6 overflow-hidden p-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-2xl font-bold">Dados da Empresa</h1>
          <AddCompanyButton company={empresa} />
        </div>
        <div className="flex items-center justify-center pt-5">
          <Card className="w-2/5">
            <CardContent className="my-9">
              <div className="flex flex-col gap-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-400">Nome</span>
                  <span>{empresa?.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-400">CNPJ</span>
                  <span>{empresa?.cnpj}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-400">Endereço</span>
                  <span>{empresa?.address}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-400">Telefone</span>
                  <span>{empresa?.phone}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-400">E-mail</span>
                  <span>{empresa?.email}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};

export default CompanyPage;
