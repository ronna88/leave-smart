"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemeProvider
      attribute="class" // Usa a classe no <html>
      defaultTheme="system" // Tema padrão baseado no sistema
      enableSystem // Habilita o tema baseado no sistema
      disableTransitionOnChange // Evita transições durante a troca de tema
    >
      {children}
    </NextThemeProvider>
  );
}
