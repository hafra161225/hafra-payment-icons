import type { ProviderId, ProviderMeta } from "./types";

export const PROVIDERS: Record<ProviderId, ProviderMeta> = {
  cdh: {
    id: "cdh",
    name: "CDH Investment Bank",
    shortName: "CDH",
    category: "bank",
  },
  centenary: {
    id: "centenary",
    name: "Centenary Bank Malawi",
    shortName: "Centenary",
    category: "bank",
  },
  ecobank: {
    id: "ecobank",
    name: "Ecobank Malawi",
    shortName: "Ecobank",
    category: "bank",
  },
  fdh: {
    id: "fdh",
    name: "FDH Bank",
    shortName: "FDH",
    category: "bank",
  },
  "first-capital": {
    id: "first-capital",
    name: "First Capital Bank Malawi",
    shortName: "FCB",
    category: "bank",
  },
  "national-bank": {
    id: "national-bank",
    name: "National Bank of Malawi",
    shortName: "NBM",
    category: "bank",
  },
  nbs: {
    id: "nbs",
    name: "NBS Bank",
    shortName: "NBS",
    category: "bank",
    defaultColorMode: "original",
  },
  "standard-bank": {
    id: "standard-bank",
    name: "Standard Bank Malawi",
    shortName: "Standard Bank",
    category: "bank",
  },
  mbc: {
    id: "mbc",
    name: "MBC Bank",
    shortName: "MBC",
    category: "bank",
  },
  "airtel-money": {
    id: "airtel-money",
    name: "Airtel Money",
    shortName: "Airtel Money",
    category: "momo",
  },
  mpamba: {
    id: "mpamba",
    name: "TNM Mpamba",
    shortName: "Mpamba",
    category: "momo",
  },
};

export const BANK_IDS = Object.values(PROVIDERS)
  .filter((p) => p.category === "bank")
  .map((p) => p.id);

export const MOMO_IDS = Object.values(PROVIDERS)
  .filter((p) => p.category === "momo")
  .map((p) => p.id);

export function getProvider(id: ProviderId): ProviderMeta {
  return PROVIDERS[id];
}

export function isProviderId(value: string): value is ProviderId {
  return value in PROVIDERS;
}
