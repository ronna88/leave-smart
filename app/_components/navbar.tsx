"use client";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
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
      <UserButton showName />
    </nav>
  );
};

export default Navbar;
