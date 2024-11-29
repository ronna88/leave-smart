import { addDays, addMonths } from "date-fns";

export function gerarPeriodosAquisitivos(dataAdmissao: Date) {
  const periodos = [];
  const hoje = new Date();
  const inicio = new Date(dataAdmissao);
  const totalAnos = hoje.getFullYear() - inicio.getFullYear();

  for (let i = 0; i <= totalAnos; i++) {
    const inicioPeriodo = addDays(addMonths(inicio, i * 12), -1);
    const fimPeriodo = addDays(addMonths(inicio, (i + 1) * 12), -2);

    let status = "Aberto";
    if (
      Math.abs(
        Math.floor(
          (fimPeriodo.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
        ) / 364,
      ) > 1
    ) {
      status = "Vencido";
    } else {
      if (fimPeriodo < hoje && addMonths(fimPeriodo, 11) > hoje) {
        status = "Pendente";
      }

      if (fimPeriodo > hoje) {
        status = "Aberto";
      }
    }

    periodos.push({
      dataInicio: inicioPeriodo,
      dataFim: fimPeriodo,
      diasTotais: 30,
      diasUsados: 0,
      diasDisponiveis: 30,
      status,
    });
  }

  return periodos;
}
