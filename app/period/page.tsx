import { auth } from "@clerk/nextjs/server";
import Navbar from "../_components/navbar";
import { DataTable } from "../_components/ui/data-table";
import { ScrollArea } from "../_components/ui/scroll-area";
import { periodColumns } from "./_columns/index";
import { redirect } from "next/navigation";
import { db } from "../_lib/prisma";

const PeriodPage = async () => {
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

  const periods = await db.periodoAquisitivo.findMany({
    where: {
      funcionario: {
        empresa: {
          userId: userId,
        },
      },
    },
    include: {
      funcionario: true,
    },
  });

  console.log("Periods: ", periods);

  return (
    <>
      <Navbar />
      <div className="flex flex-col space-y-6 overflow-hidden p-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-2xl font-bold">
            Status dos períodos aquisitivos
          </h1>
        </div>
        <div className="flex w-full items-center justify-center">
          <div className="w-2/4">
            <ScrollArea className="w-full">
              <DataTable
                columns={periodColumns}
                data={JSON.parse(JSON.stringify(periods))}
              />
            </ScrollArea>
          </div>
        </div>
      </div>
    </>
  );
};

export default PeriodPage;
