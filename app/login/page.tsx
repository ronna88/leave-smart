import Image from "next/image";
import { Button } from "../_components/ui/button";
import { LogInIcon } from "lucide-react";
import { SignInButton } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";

const Login = async () => {
  const { userId } = await auth();
  if (userId) {
    redirect("/");
  }

  return (
    <div className="grid h-full grid-cols-2">
      <div className="mx-auto flex max-w-[600px] flex-col justify-center p-8">
        <Image
          src="/logo.png"
          alt="Leave Smart"
          width={250}
          height={60}
          className="mb-8 object-cover"
        />
        <h1 className="mb-3 text-4xl font-bold">Bem vindo</h1>
        <p className="mb-8 text-muted-foreground">
          O LeaveSmart é uma plataforma inovadora projetada para gerenciar com
          eficiência as férias dos funcionários de empresas de todos os
          tamanhos. Com um foco em automação e conformidade com as leis
          trabalhistas brasileiras, o sistema facilita a administração de
          períodos aquisitivos, férias vencidas, parcelamentos e saldo de dias,
          tudo em um ambiente intuitivo e seguro.
        </p>
        <SignInButton>
          <Button variant="outline">
            <LogInIcon className="mr-2" />
            Fazer login ou criar conta
          </Button>
        </SignInButton>
      </div>

      <div className="relative h-full w-full">
        <Image
          src="/vacation.png"
          alt="faça login"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
};

export default Login;
