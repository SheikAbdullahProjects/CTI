"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

/**
 * Class-based dark mode via next-themes. Dark is the default art direction,
 * but the whole palette is tokenised so light mode stays fully designed.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      storageKey="cloudive-theme"
    >
      {children}
    </NextThemesProvider>
  );
}
