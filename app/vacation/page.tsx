import { auth } from "@clerk/nextjs/server";
import Navbar from "../_components/navbar";
import { redirect } from "next/navigation";
import { db } from "../_lib/prisma";
import { ScrollArea } from "../_components/ui/scroll-area";
import AddVacationButton from "../_components/add-vacation-button";

const VactionPage = async () => {
  const { userId } = await auth();
  if (!userId) {
    redirect("/login");
  }
  const empresa = await db.empresa.findMany({
    where: {
      userId: userId,
    },
  });
  if (empresa.length === 0) {
    redirect("/company");
  }

  const employees = await db.funcionario.findMany({
    where: {
      empresa: {
        userId: userId,
      },
    },
  });

  const periodosAquisitivos = await db.periodoAquisitivo.findMany({
    where: {
      funcionario: {
        empresa: {
          userId: userId,
        },
      },
    },
  });

  return (
    <>
      <Navbar />
      <div className="flex flex-col space-y-6 overflow-hidden p-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-2xl font-bold">Registro de Férias</h1>
          <AddVacationButton
            employees={employees}
            periodosAquisitivos={periodosAquisitivos}
          />
        </div>
        <div className="flex w-full items-center justify-center">
          <div className="w-2/4">
            <ScrollArea className="h-full"></ScrollArea>
          </div>
        </div>
      </div>
    </>
  );
};

export default VactionPage;
