import type { Metadata } from "next";
import "./globals.css";
import { AppNavigation } from "@/components/app-navigation";
import { CurrencyPreferencesProvider } from "@/lib/currency-preferences";

export const metadata: Metadata = {
  title: "TokenTuner | AI Cost Intelligence",
  description: "Estimate and compare AI token costs with transparent workload assumptions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="sr-only z-50 rounded bg-teal-300 px-4 py-2 font-semibold text-slate-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to main content
        </a>
        <CurrencyPreferencesProvider>
          <AppNavigation />
          {children}
        </CurrencyPreferencesProvider>
      </body>
    </html>
  );
}
