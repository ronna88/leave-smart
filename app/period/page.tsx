// app/period/page.tsx
import { auth } from "@clerk/nextjs/server";
import Navbar from "../_components/navbar";
import { DataTable } from "../_components/ui/data-table";
import { ScrollArea } from "../_components/ui/scroll-area";
import { periodColumns } from "./_columns/index";
import { redirect } from "next/navigation";
import { db } from "../_lib/prisma";
import PaginationPeriod from "../_components/period-pagination";

interface SearchParams {
  page?: string;
}

interface PeriodPageProps {
  searchParams: SearchParams;
}
const PeriodPage = async ({ searchParams }: PeriodPageProps) => {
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

  const page = parseInt(searchParams.page ?? "1");
  const pageSize = 50;
  const skip = (page - 1) * pageSize;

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
    skip: skip,
    take: pageSize,
  });

  const totalPeriods = await db.periodoAquisitivo.count({
    where: {
      funcionario: {
        empresa: {
          userId: userId,
        },
      },
    },
  });

  const totalPages = Math.ceil(totalPeriods / pageSize);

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
            <PaginationPeriod currentPage={page} totalPages={totalPages} />
          </div>
        </div>
      </div>
    </>
  );
};

export default PeriodPage;
