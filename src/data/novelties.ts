/**
 * Novedades del sitio (antes hardcodeadas dentro de `src/app/page.tsx`).
 * Se movieron a un archivo propio para que sean editables desde el panel /admin.
 */
export interface Novelty {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
}

export const novelties: Novelty[] = [
  {
    id: "n1",
    category: "Lanzamiento",
    date: "2026",
    title: "Nueva línea de cajas compactas y abrazaderas homologadas",
    excerpt:
      "Incorporamos la nueva generación de cajas de conexión base abierta y abrazaderas de derivación homologadas para redes de agua potable de alta exigencia.",
    image: "/novedades/novedad-cajas-homologadas.jpg",
  },
  {
    id: "n2",
    category: "Planta Industrial",
    date: "2026",
    title: "Expansión de planta e incorporación de inyección robótica 24/7",
    excerpt:
      "Sumamos nuevas celdas automatizadas de inyección para garantizar abastecimiento continuo y tolerancias certificadas ISO 9001:2015 en grandes pliegos.",
    image: "/novedades/novedad-planta-robotica.jpg",
  },
  {
    id: "n3",
    category: "Distribución Regional",
    date: "2026",
    title: "Acuerdos estratégicos de logística y exportación en Sudamérica",
    excerpt:
      "Consolidamos nuestra cobertura nacional y despachos regionales hacia Brasil, Uruguay y países limítrofes con stock permanente.",
    image: "/novedades/novedad-logistica-regional.jpg",
  },
];
