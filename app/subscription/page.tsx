import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Navbar from "../_components/navbar";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "../_components/ui/card";
import { CheckIcon, CloudUploadIcon, XIcon } from "lucide-react";
import AquirePlanButton from "./_components/acquire-plan-button";
import { Badge } from "../_components/ui/badge";
import { db } from "../_lib/prisma";

const SubscriptionPage = async () => {
  const { userId } = await auth();
  if (!userId) {
    redirect("/login");
  }

  const totalEmployee = await db.funcionario.count({
    where: {
      empresa: {
        userId: userId,
      },
    },
  });

  const user = await clerkClient().users.getUser(userId);
  const hasEsstialPlan = user.publicMetadata.subscriptionPlan == "essential";
  const hasProfessionalPlan =
    user.publicMetadata.subscriptionPlan == "professional";

  return (
    <>
      <Navbar />
      <div className="space-y-6 p-6">
        <h1 className="text-2xl font-bold">Assinatura</h1>

        <div className="flex justify-center gap-6">
          <Card className="w-[450px]">
            <CardHeader className="relative border-b border-solid py-8">
              {!hasEsstialPlan && !hasProfessionalPlan ? (
                <Badge className="absolute left-4 top-4 bg-primary/30 text-primary">
                  Ativo
                </Badge>
              ) : (
                ""
              )}
              <h2 className="text-center text-2xl font-semibold">
                Plano Básico
              </h2>
              <div className="flex items-center justify-center gap-3">
                <span className="text-4xl">R$</span>
                <span className="text-6xl font-semibold">0</span>
                <span className="text-2xl text-muted-foreground">/mês</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 py-8">
              <div className="flex items-center gap-2">
                <CheckIcon className="text-primary" />
                <p>
                  Apenas 5 funcionários{" "}
                  <span
                    className={
                      !hasEsstialPlan && !hasProfessionalPlan
                        ? "font-semibold text-primary"
                        : ""
                    }
                  >
                    (
                    {!hasEsstialPlan && !hasProfessionalPlan
                      ? totalEmployee
                      : 0}
                    /5)
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <XIcon />
                <p>Relatórios de IA</p>
              </div>
            </CardContent>
          </Card>
          <Card className="flex w-[450px] flex-col justify-between">
            <CardHeader className="relative border-b border-solid py-8">
              {hasEsstialPlan && (
                <Badge className="absolute left-4 top-4 bg-primary/30 text-primary">
                  Ativo
                </Badge>
              )}
              <h2 className="text-center text-2xl font-semibold">
                Plano Essencial
              </h2>
              <div className="flex items-center justify-center gap-3">
                <span className="text-4xl">R$</span>
                <span className="text-6xl font-semibold">19,90</span>
                <span className="text-2xl text-muted-foreground">/mês</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 py-8">
              <div className="flex items-center gap-2">
                <CheckIcon className="text-primary" />
                <p>
                  Até 25 funcionários{" "}
                  <span
                    className={
                      hasEsstialPlan ? "font-semibold text-primary" : ""
                    }
                  >
                    ({hasEsstialPlan ? totalEmployee : 0}/25)
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <CloudUploadIcon className="text-primary" />
                <p className="italic">
                  Em implementação: Gestão detalhada dos períodos aquisitivos
                </p>
              </div>
              <div className="flex items-center gap-2">
                <CloudUploadIcon className="text-primary" />
                <p className="italic">Em implementação: Relatórios de IA</p>
              </div>

              <div className="flex items-center gap-2">
                <CloudUploadIcon className="text-primary" />
                <p className="italic">
                  Em implementação: notificação por email sobre vencimento de
                  férias
                </p>
              </div>
            </CardContent>
            <CardFooter className="mb-0 mt-auto">
              <AquirePlanButton
                priceId={
                  process.env.NEXT_PUBLIC_STRIPE_ESSENTIALS_PRICE_ID as string
                }
              />
            </CardFooter>
          </Card>

          <Card className="flex w-[450px] flex-col justify-between">
            <CardHeader className="relative border-b border-solid py-8">
              {hasProfessionalPlan && (
                <Badge className="absolute left-4 top-4 bg-primary/30 text-primary">
                  Ativo
                </Badge>
              )}
              <h2 className="text-center text-2xl font-semibold">
                Plano Profissional
              </h2>
              <div className="flex items-center justify-center gap-3">
                <span className="text-4xl">R$</span>
                <span className="text-6xl font-semibold">59,90</span>
                <span className="text-2xl text-muted-foreground">/mês</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 py-8">
              <div className="flex items-center gap-2">
                <CheckIcon className="text-primary" />
                <p>
                  Até 100 funcionários{" "}
                  <span
                    className={
                      hasProfessionalPlan ? "font-bold text-primary" : ""
                    }
                  >
                    ({hasProfessionalPlan ? totalEmployee : 0}
                    /100)
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon className="text-primary" />
                <p>
                  Suporte prioritário por e-mail e chat com prazo de resposta de
                  até 24h
                </p>
              </div>
              <div className="flex items-center gap-2">
                <CloudUploadIcon className="text-primary" />
                <p className="italic">
                  Em implementação: Gestão detalhada dos períodos aquisitivos
                </p>
              </div>
              <div className="flex items-center gap-2">
                <CloudUploadIcon className="text-primary" />
                <p className="italic">Em implementação: Relatórios de IA</p>
              </div>

              <div className="flex items-center gap-2">
                <CloudUploadIcon className="text-primary" />
                <p className="italic">
                  Em implementação: notificação por email sobre vencimento de
                  férias
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <AquirePlanButton
                priceId={
                  process.env.NEXT_PUBLIC_STRIPE_PROFESSIONAL_PRICE_ID as string
                }
              />
            </CardFooter>
          </Card>
        </div>
      </div>
    </>
  );
};

export default SubscriptionPage;
