import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Navbar from "./_components/navbar";
import { db } from "./_lib/prisma";
import DashboardCard from "./_components/dashboard/dashboard-card";
import DashboardList from "./_components/dashboard/dashboard-list";
import PieChartComponent from "./_components/dashboard/dashboard-pie";
import BarChartComponent from "./_components/dashboard/dashboard-bar";

const Home = async () => {
  const { userId } = await auth();
  if (!userId) {
    redirect("/login");
  }

  //TODO: Implementar as notificações de férias vencidas e próximas a vencer para o usuário
  // notificações por email

  const empresa = await db.empresa.findMany({
    where: {
      userId: userId,
    },
  });
  if (empresa.length === 0) {
    redirect("/company");
  }

  const totalFuncionarios = await db.funcionario.count({
    where: {
      empresaId: empresa[0].id,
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
  const totalAbertos = await db.periodoAquisitivo.count({
    where: {
      funcionario: {
        empresaId: empresa[0].id,
      },
      status: "Aberto",
    },
  });

  const totalPendentes = await db.periodoAquisitivo.count({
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

  const totalFuncionariosComFeriasVencidas = await db.funcionario.count({
    where: {
      empresaId: empresa[0].id,
      periodosAquisitivos: {
        some: {
          dataFim: {
            lte: new Date(new Date().setMonth(new Date().getMonth() - 1)),
          },
        },
      },
    },
  });

  const totalFuncionariosComFeriasPendentes = await db.funcionario.count({
    where: {
      empresaId: empresa[0].id,
      periodosAquisitivos: {
        some: {
          status: "Pendente",
        },
      },
    },
  });

  const totalFuncionariosComFeriasAbertas = await db.funcionario.count({
    where: {
      empresaId: empresa[0].id,
      periodosAquisitivos: {
        some: {
          status: "Aberto",
        },
      },
    },
  });

  const totalPeriodosAquisivitivos = await db.periodoAquisitivo.count({
    where: {
      funcionario: {
        empresaId: empresa[0].id,
      },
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
        <div className="col-span-8 grid grid-cols-1 gap-2">
          <div className="flex justify-center pt-2">
            <div className="flex gap-2">
              <DashboardCard
                title="Total de Colaboradores"
                value={totalFuncionarios}
              />
              <DashboardCard
                title="Colaboradores com Férias Vencidas"
                value={totalFuncionariosComFeriasVencidas}
              />
              <DashboardCard
                title="Total de Férias Pendentes"
                value={totalPendentes}
              />
              <DashboardCard
                title="Total de Períodos Aquisitivos em Aberto"
                value={totalAbertos}
              />
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="grid w-10/12 grid-cols-2 gap-2">
              <PieChartComponent
                totalVencidos={totalVencidos}
                totalAbertos={totalAbertos}
                totalPendentes={totalPendentes}
                totalPeriodosAquisivitivos={totalPeriodosAquisivitivos}
              />
              <BarChartComponent
                totalFuncionariosComFeriasVencidas={
                  totalFuncionariosComFeriasVencidas
                }
                totalFuncionariosComFeriasPendentes={
                  totalFuncionariosComFeriasPendentes
                }
                totalFuncionariosComFeriasAbertas={
                  totalFuncionariosComFeriasAbertas
                }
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
