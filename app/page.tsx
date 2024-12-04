import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Navbar from "./_components/navbar";
import { db } from "./_lib/prisma";
import DashboardCard from "./_components/dashboard/dashboard-card";
import DashboardList from "./_components/dashboard/dashboard-list";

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

  const periodosAquisitivos = await db.periodoAquisitivo.findMany({
    where: {
      funcionario: {
        empresaId: empresa[0].id,
      },
      dataFim: {
        lte: new Date(new Date().setMonth(new Date().getMonth() - 1)),
      },
    },
    include: {
      funcionario: true,
    },
    orderBy: {
      dataFim: "asc",
    },
  });

  return (
    <>
      <Navbar />
      <div className="grid grid-cols-12">
        {/* Coluna da esquerda */}
        <div className="col-span-2 px-6">
          <div className="grid grid-cols-1 gap-4"></div>
        </div>

        {/* Coluna central */}
        <div className="col-span-8 grid grid-cols-1">
          <div className="flex justify-center py-8">
            <div className="flex gap-4">
              <DashboardCard
                title="Períodos Aquisitivos Abertos"
                value={diasDisponiveis}
                color="text-green-500"
              />
              <DashboardCard
                title="Total de Férias Vencidas"
                value={totalVencidos}
                color="text-red-500"
              />
              <DashboardCard
                title="Total de Férias Pendentes"
                value={totalPendente}
                color="text-orange-500"
              />
              <DashboardCard
                title="Total de Férias Abertas"
                value={totalAberto}
                color="text-blue-500"
              />
            </div>
          </div>
          <div className="flex w-11/12 justify-center gap-4 justify-self-center">
            <DashboardList
              title="Períodos Aquisitivos Vencidos e próximos a vencer"
              description="Uma breve listagem dos períodos aquisitivos que estão vencidos ou próximos a vencer."
              periodosAquisitivos={periodosAquisitivos}
            />
          </div>
        </div>

        {/* Coluna da direita */}
        <div className="col-span-2 flex justify-end px-4">
          <span></span>
        </div>
      </div>
    </>
  );
};

export default Home;
