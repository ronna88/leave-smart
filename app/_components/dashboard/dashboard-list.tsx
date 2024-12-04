import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

interface DashboardListProps {
  title: string;
  description: string;
  periodosAquisitivos: PeriodoAquisitivo[];
}

interface PeriodoAquisitivo {
  id: string;
  dataInicio: Date;
  dataFim: Date;
  diasDisponiveis: number;
  status: string;
  funcionario: {
    name: string;
  };
}

const DashboardList = ({
  title,
  description,
  periodosAquisitivos,
}: DashboardListProps) => {
  function calcularDiasVencidosOuRestantes(fimPeriodo: Date) {
    const fim = new Date(fimPeriodo);

    const prazoGozo = new Date(fim);
    prazoGozo.setFullYear(prazoGozo.getFullYear() + 1);

    const hoje = new Date();

    const diffTime = hoje.getTime() - prazoGozo.getTime();
    const dias = Math.floor(Math.abs(diffTime) / (1000 * 60 * 60 * 24));

    if (hoje > prazoGozo) {
      return { diasVencidos: dias };
    } else {
      return { diasRestantes: dias };
    }
  }

  const getColor = (status: string) => {
    if (status === "Pendente") {
      return "text-yellow-400";
    } else if (status === "Fechado") {
      return "text-green-400";
    } else if (status === "Vencido") {
      return "text-red-400";
    } else {
      return "text-gray-200";
    }
  };

  return (
    <>
      <Card className="w-11/12">
        <CardHeader>
          <CardTitle className="font-normal">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {periodosAquisitivos?.map((periodo) => (
            <div
              className="flex flex-row justify-between gap-2 px-20"
              key={periodo.id}
            >
              <p className="">{periodo.funcionario.name}</p>
              <p>
                Status:{" "}
                <span className={getColor(periodo.status)}>
                  {periodo.status}
                </span>
                {"  | "}
                {calcularDiasVencidosOuRestantes(periodo.dataFim)
                  .diasVencidos !== undefined
                  ? `${calcularDiasVencidosOuRestantes(periodo.dataFim).diasVencidos} dias vencidos`
                  : `${calcularDiasVencidosOuRestantes(periodo.dataFim).diasRestantes} dias restantes`}{" "}
                {" | Período Aquisitivo: "}
                {periodo.dataInicio.toLocaleDateString()} -{" "}
                {periodo.dataFim.toLocaleDateString()}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  );
};

export default DashboardList;
