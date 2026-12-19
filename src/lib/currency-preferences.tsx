"use client";

import { createContext, useContext, useMemo, useState } from "react";

export type DisplayCurrency = "USD" | "INR";

type CurrencyPreferences = {
  displayCurrency: DisplayCurrency;
  setDisplayCurrency: (currency: DisplayCurrency) => void;
  usdToInrRate: string;
  setUsdToInrRate: (rate: string) => void;
  formatCurrency: (usdAmount: number, fractionDigits?: number) => string;
};

const CurrencyPreferencesContext = createContext<CurrencyPreferences | null>(null);

export function CurrencyPreferencesProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [displayCurrency, setDisplayCurrency] = useState<DisplayCurrency>("USD");
  const [usdToInrRate, setUsdToInrRate] = useState("");

  const value = useMemo<CurrencyPreferences>(() => {
    const rate = Number(usdToInrRate);
    const hasRate = usdToInrRate.trim() !== "" && Number.isFinite(rate) && rate > 0;

    return {
      displayCurrency,
      setDisplayCurrency,
      usdToInrRate,
      setUsdToInrRate,
      formatCurrency: (usdAmount, fractionDigits = 2) => {
        const currency = displayCurrency === "INR" && hasRate ? "INR" : "USD";
        const amount = currency === "INR" ? usdAmount * rate : usdAmount;
        const locale = currency === "INR" ? "en-IN" : "en-US";

        if (!Number.isFinite(amount)) return "—";

        const formatted = new Intl.NumberFormat(locale, {
          style: "currency",
          currency,
          minimumFractionDigits: fractionDigits,
          maximumFractionDigits: fractionDigits,
        }).format(amount);
        return displayCurrency === "INR" && !hasRate
          ? `USD ${formatted.replace("$", "")}`
          : formatted;
      },
    };
  }, [displayCurrency, usdToInrRate]);

  return (
    <CurrencyPreferencesContext.Provider value={value}>
      {children}
    </CurrencyPreferencesContext.Provider>
  );
}

export function useCurrencyPreferences() {
  const preferences = useContext(CurrencyPreferencesContext);
  if (!preferences) {
    throw new Error("Currency preferences must be used within their provider.");
  }
  return preferences;
}
