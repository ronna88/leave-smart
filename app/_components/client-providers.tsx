"use client";

import { ThemeProvider } from "@/app/_components/theme-provider";

export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
