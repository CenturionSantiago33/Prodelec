/**
 * Datos institucionales estáticos reutilizables (clientes y presencia geográfica).
 */

export interface Client {
  name: string;
  fullName: string;
  abbr: string;
  logo: string;
  sector?: string;
}

/** Prestatarias y empresas de referencia que confían en Prodelec (logos oficiales en /public/clientes). */
export const CLIENTS: Client[] = [
  {
    name: "AySA",
    fullName: "AGUA Y SANEAMIENTOS ARGENTINOS",
    abbr: "AySA",
    logo: "/clientes/aysa.jpeg",
    sector: "Agua y Saneamiento",
  },
  {
    name: "ABSA",
    fullName: "AGUAS BONAERENSES S.A.",
    abbr: "ABSA",
    logo: "/clientes/absa.jpeg",
    sector: "Agua y Saneamiento",
  },
  {
    name: "Aguas Cordobesas",
    fullName: "AGUAS CORDOBESAS S.A.",
    abbr: "AC",
    logo: "/clientes/aguas-cordobesas.jpeg",
    sector: "Agua y Saneamiento",
  },
  {
    name: "Aguas Mendocinas",
    fullName: "AYSAM S.A.",
    abbr: "AM",
    logo: "/clientes/aguas-mendocinas.jpeg",
    sector: "Agua y Saneamiento",
  },
  {
    name: "MetroGAS",
    fullName: "GAS NATURAL",
    abbr: "MetroGAS",
    logo: "/clientes/metrogas.png",
    sector: "Gas Natural",
  },
  {
    name: "SAMSA",
    fullName: "AGUA Y SANEAMIENTO - MISIONES",
    abbr: "SAMSA",
    logo: "/clientes/samsa.jpeg",
    sector: "Agua y Saneamiento",
  },
  {
    name: "ASSA",
    fullName: "AGUAS SANTAFESINAS S.A.",
    abbr: "assa",
    logo: "/clientes/assa.jpeg",
    sector: "Agua y Saneamiento",
  },
  {
    name: "Aguas de Corrientes",
    fullName: "AGUA Y SANEAMIENTO",
    abbr: "ACORR",
    logo: "/clientes/aguas-de-corrientes.jpeg",
    sector: "Agua y Saneamiento",
  },
  {
    name: "OSSE",
    fullName: "OBRAS SANITARIAS MGP",
    abbr: "OSSE",
    logo: "/clientes/osse.jpeg",
    sector: "Agua y Saneamiento",
  },
  {
    name: "Naturgy",
    fullName: "ENERGÍA Y GAS",
    abbr: "Naturgy",
    logo: "/clientes/naturgy.png",
    sector: "Gas Natural y Energía",
  },
];

export interface CountryPresence {
  flag: string;
  name: string;
}

/** Presencia geográfica / destino de exportación. */
export const COUNTRIES: CountryPresence[] = [
  { flag: "🇦🇷", name: "Argentina" },
  { flag: "🇧🇷", name: "Brasil" },
  { flag: "🇺🇾", name: "Uruguay" },
  { flag: "🇨🇱", name: "Chile" },
  { flag: "🇧🇴", name: "Bolivia" },
];
