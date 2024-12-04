import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { addMonths } from "date-fns";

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
  const diasParaVencer = (periodo: PeriodoAquisitivo) => {
    const dataVencimento = addMonths(new Date(periodo.dataFim), 22);
    const dataAtual = new Date();

    const diffTime = dataVencimento.getTime() - dataAtual.getTime();
    const dias = Math.ceil(diffTime / (1000 * 60 * 60 * 24) + 1);
    return dias;
  };

  const getColor = (periodo: PeriodoAquisitivo) => {
    if (diasParaVencer(periodo) <= 0) {
      return "text-red-500/60";
    }
    if (diasParaVencer(periodo) <= 30) {
      return "text-yellow-500/40";
    }
    if (diasParaVencer(periodo) > 30) {
      return "text-green-500/40";
    }
    return "";
  };

  // Ao inserir esse componente novo, foi identificada uma divergência de status.
  // CONFERIR SE OS STATUS ESTÃO CORRETOS, OU SE VIERAM DE DADOS DO BANCO QUE JÁ ESTAVAM ERRADOS
  return (
    <>
      <Card className="w-6/12">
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
              <p className={getColor(periodo)}>
                Status: {periodo.status} {diasParaVencer(periodo)} dias -{" "}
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
