import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Navbar from "./_components/navbar";
import { db } from "./_lib/prisma";
import DashboardCard from "./_components/dashboard/dashboard-card";

const Home = async () => {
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

  const diasDisponiveis = await db.periodoAquisitivo.count({
    where: {
      funcionario: {
        empresaId: empresa[0].id,
      },
      diasDisponiveis: {
        gt: 0,
      },
    },
  });

  const totalVencidos = await db.periodoAquisitivo.count({
    where: {
      funcionario: {
        empresaId: empresa[0].id,
      },
      status: "Vencido",
    },
  });
  const totalAberto = await db.periodoAquisitivo.count({
    where: {
      funcionario: {
        empresaId: empresa[0].id,
      },
      status: "Aberto",
    },
  });

  const totalPendente = await db.periodoAquisitivo.count({
    where: {
      funcionario: {
        empresaId: empresa[0].id,
      },
      status: "Pendente",
    },
  });

  return (
    <>
      <Navbar />
      <div className="flex h-full justify-center gap-4 pt-10">
        <div>
          <DashboardCard
            title="Períodos Aquisitivos Abertos"
            value={diasDisponiveis}
            color="text-green-500"
          />
        </div>

        <div>
          <DashboardCard
            title="Total de Férias Vencidas"
            value={totalVencidos}
            color="text-red-500"
          />
        </div>

        <div>
          <DashboardCard
            title="Total de Férias Pendentes"
            value={totalPendente}
            color="text-orange-500"
          />
        </div>

        <div>
          <DashboardCard
            title="Total de Férias Abertas"
            value={totalAberto}
            color="text-blue-500"
          />
        </div>
      </div>
    </>
  );
};

export default Home;
