"use client";

import { useTheme } from "next-themes";
import { UserButton } from "@clerk/nextjs";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { dark } from "@clerk/themes";

// Carregando ícones dinamicamente para evitar problemas de SSR
const SunIcon = dynamic(
  () => import("lucide-react").then((mod) => mod.SunIcon),
  { ssr: false },
);
const MoonIcon = dynamic(
  () => import("lucide-react").then((mod) => mod.MoonIcon),
  { ssr: false },
);

const Navbar = () => {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <nav className="flex justify-between border-b border-solid px-8 py-4">
      <div className="flex items-center gap-10">
        <Image src="/logo.png" alt="Leave Smart" width={60} height={39} />
        <Link
          href="/"
          className={
            pathname === "/"
              ? "font-bold text-primary"
              : "text-muted-foreground"
          }
        >
          Dashboard
        </Link>
        <Link
          href="/company"
          className={
            pathname === "/company"
              ? "font-bold text-primary"
              : "text-muted-foreground"
          }
        >
          Empresa
        </Link>
        <Link
          href="/employee"
          className={
            pathname === "/employee"
              ? "font-bold text-primary"
              : "text-muted-foreground"
          }
        >
          Funcionários
        </Link>
        <Link
          href="/vacation"
          className={
            pathname === "/vacation"
              ? "font-bold text-primary"
              : "text-muted-foreground"
          }
        >
          Férias
        </Link>
        <Link
          href="/period"
          className={
            pathname === "/period"
              ? "font-bold text-primary"
              : "text-muted-foreground"
          }
        >
          Períodos Aquisitivos
        </Link>
        <Link
          href="/subscription"
          className={
            pathname === "/subscription"
              ? "font-bold text-primary"
              : "text-muted-foreground"
          }
        >
          Assinatura
        </Link>
      </div>
      <div className="flex items-center gap-6">
        {/* Botão para alternância de tema */}
        <Button
          variant="ghost"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? <SunIcon size={24} /> : <MoonIcon size={24} />}
        </Button>

        {theme === "dark" ? (
          <UserButton
            showName
            appearance={{
              baseTheme: dark,
            }}
          />
        ) : (
          <UserButton showName />
        )}
      </div>
    </nav>
  );
};

export default Navbar;
