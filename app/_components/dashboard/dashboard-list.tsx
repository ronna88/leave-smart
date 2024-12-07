import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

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
        <CardContent>
          <Table className="text-center">
            <TableHeader className="bg-background">
              <TableRow className="font-bold">
                <TableCell>Colaborador</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Dif Dias</TableCell>
                <TableCell>Período Aquisitivo</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {periodosAquisitivos?.map((periodo) => (
                <TableRow key={periodo.id}>
                  <TableCell>{periodo.funcionario.name}</TableCell>
                  <TableCell>
                    <span className={getColor(periodo.status)}>
                      {periodo.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    {calcularDiasVencidosOuRestantes(periodo.dataFim)
                      .diasVencidos !== undefined
                      ? `${calcularDiasVencidosOuRestantes(periodo.dataFim).diasVencidos} dias vencidos`
                      : `${calcularDiasVencidosOuRestantes(periodo.dataFim).diasRestantes} dias restantes`}
                  </TableCell>
                  <TableCell>
                    {periodo.dataInicio.toLocaleDateString()} -{" "}
                    {periodo.dataFim.toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
};

export default DashboardList;
