import { Category, Product } from "@/types";

// ─────────────────────────────────────────────────────────────────────────────
// CATEGORÍAS OFICIALES DE PRODUCTO — PRODELEC
// ─────────────────────────────────────────────────────────────────────────────
export const categories: Category[] = [
  {
    id: "cajas-conexion",
    niches: ["agua", "saneamiento", "gas"],
    slug: "cajas-conexion",
    name: "Cajas de Conexión y Protección",
    order: 1,
    color: "#1a65b5", // Prodelec Corporate Blue
    image: "/productos/categorias/cajas-conexion.jpeg",
    technicalSheet: "/productos/LP 09-2024 CAJAS.pdf",
    // Fichas oficiales de modelos de la línea que aún no están publicados como
    // producto. Los 4 modelos publicados (C1400CS, C11530CS, C4200CSLC y
    // C10500CS) ya llevan su ficha en la ficha del producto.
    technicalSheets: [
      { label: "Boca de Acceso a Conexión Cloacal Homologada C4170 CSLC", url: "/fichas/ficha-tecnica-boca-de-acceso-a-conexion-cloacal-homologada-c4170-cslc.pdf" },
      { label: "Boca de Acceso a Conexión Cloacal C4171 CSLC", url: "/fichas/ficha-tecnica-boca-de-acceso-a-conexion-cloacal-c4171-cslc.pdf" },
      { label: "Caja Brasero para Válvula Esclusa C4171 CSLVE", url: "/fichas/ficha-tecnica-caja-brasero-para-valvula-esclusa-c4171-cslve.pdf" },
      { label: "Caja Brasero para Válvula Esclusa C6201 CSLVE", url: "/fichas/ficha-tecnica-caja-brasero-para-valvula-esclusa-c6201-cslve.pdf" },
      { label: "Caja Compacta C1401 CS", url: "/fichas/ficha-tecnica-caja-compacta-c1401-cs.pdf" },
      { label: "Caja Compacta C5151 CS", url: "/fichas/ficha-tecnica-caja-compacta-c5151-cs.pdf" },
      { label: "Caja Cx Cloacal C4201 CSLC", url: "/fichas/ficha-tecnica-caja-cx-cloacal-c4201-cslc.pdf" },
      { label: "Caja Plástica para Hidrante C5201 CSLH", url: "/fichas/ficha-tecnica-caja-plastica-para-hidrante-c5201-cslh.pdf" },
      { label: "Caja Recta Alta Homologada C12530 CS", url: "/fichas/ficha-tecnica-caja-recta-alta-homologada-c12530-cs.pdf" },
      { label: "Caja Recta Alta C12531 CS", url: "/fichas/ficha-tecnica-caja-recta-alta-c12531-cs.pdf" },
      { label: "Caja Recta Baja C11531 CS", url: "/fichas/ficha-tecnica-caja-recta-baja-c11531-cs.pdf" },
      { label: "Caja Reducida C2201 CS", url: "/fichas/ficha-tecnica-caja-reducida-c2201-cs.pdf" },
      { label: "Caja Reducida C6151 CS", url: "/fichas/ficha-tecnica-caja-reducida-c6151-cs.pdf" },
    ],
    description: "Cajas y gabinetes en polímeros de ingeniería para protección de medidores y válvulas en redes de agua potable, cloaca y gas.",
    subcategories: ["Compactas", "Reducidas", "Rectas", "Cloacales", "Válvula Esclusa", "Hidrante", "Gas"],
    nameI18n: {
      es: "Cajas de Conexión y Protección",
      en: "Connection & Meter Protection Boxes",
      pt: "Caixas de Conexão e Proteção",
      zh: "管道接线与水表保护箱",
    },
    descriptionI18n: {
      es: "Cajas y gabinetes en polímeros de ingeniería para protección de medidores y válvulas en redes de agua potable, cloaca y gas.",
      en: "Engineering polymer enclosures for meter and valve protection in drinking water, sewage, and gas networks.",
      pt: "Caixas e gabinetes em polímeros de engenharia para proteção de medidores e válvulas em redes de água, esgoto e gás.",
      zh: "用于饮用水、排污与燃气管网中水表与阀门防护的高分子工程塑料箱及箱体组件。",
    },
    subcategoriesI18n: {
      es: ["Compactas", "Reducidas", "Rectas", "Cloacales", "Válvula Esclusa", "Hidrante", "Gas"],
      en: ["Compact", "Reduced", "Straight", "Sewage", "Gate Valve", "Hydrant", "Gas"],
      pt: ["Compactas", "Reduzidas", "Retas", "Cloacais", "Válvula Gaveta", "Hidrante", "Gás"],
      zh: ["紧凑型", "微型", "直通型", "排污专用", "闸阀箱", "消火栓箱", "燃气专用"],
    },
  },
  {
    id: "abrazaderas-derivacion",
    niches: ["agua", "gas"],
    slug: "abrazaderas-derivacion",
    name: "Abrazaderas de Derivación",
    order: 2,
    color: "#0284c7", // Steel Blue
    image: "/productos/categorias/abrazaderas-derivacion.jpeg",
    technicalSheet: "/productos/LP 13-2025-AB.DER. HOMOLOGADAS.pdf",
    // Fichas de los modelos de la línea que no están publicados como producto.
    // Las versiones ABS y PP comparten código interno en el origen (AD-INS /
    // AD-RAP), por eso se identifican por su nombre técnico completo.
    technicalSheets: [
      { label: "Abrazadera de Derivación ABS con Inserto", url: "/fichas/ficha-tecnica-abrazadera-derivacion-abs-con-inserto.pdf" },
      { label: "Abrazadera de Derivación ABS Inserto con Racord Bronce", url: "/fichas/ficha-tecnica-abrazadera-derivacion-abs-inserto-con-racord-bronce.pdf" },
      { label: "Abrazadera de Derivación ABS Salida PEAD Homologada", url: "/fichas/ficha-tecnica-abrazadera-derivacion-abs-salida-pead-homologada.pdf" },
      { label: "Abrazadera de Derivación PP con Inserto", url: "/fichas/ficha-tecnica-abrazadera-derivacion-pp-con-inserto.pdf" },
      { label: "Abrazadera de Derivación PP Salida PEAD", url: "/fichas/ficha-tecnica-abrazadera-derivacion-pp-salida-pead.pdf" },
    ],
    description: "Sistemas de acople y derivación domiciliaria e industrial para cañerías de PVC, PEAD, Asbesto Cemento e Hierro.",
    subcategories: ["Estándar", "Inserto Metálico", "Racor Bronce", "Racor Plástico", "Económicas"],
    nameI18n: {
      es: "Abrazaderas de Derivación",
      en: "Tapping Saddles & Clamps",
      pt: "Abraçadeiras de Derivação",
      zh: "分流抱箍 / 管道接头",
    },
    descriptionI18n: {
      es: "Sistemas de acople y derivación domiciliaria e industrial para cañerías de PVC, PEAD, Asbesto Cemento e Hierro.",
      en: "Coupling and service tapping saddle systems for PVC, HDPE, ductile iron, and AC pipe networks.",
      pt: "Sistemas de acoplamento e derivação predial e industrial para tubulações de PVC, PEAD, ferro fundido e fibrocimento.",
      zh: "适用于 PVC、HDPE、球墨铸铁与水泥管道的市政民用及工业管线分流耦合抱箍系统。",
    },
    subcategoriesI18n: {
      es: ["Estándar", "Inserto Metálico", "Racor Bronce", "Racor Plástico", "Económicas"],
      en: ["Standard", "Metal Insert", "Brass Connector", "Plastic Connector", "Economy"],
      pt: ["Padrão", "Inserto Metálico", "Conexão Latão", "Conexão Plástica", "Econômicas"],
      zh: ["标准款", "金属嵌件", "黄铜接头", "塑料接头", "经济款"],
    },
  },
  {
    id: "abrazaderas-reparacion",
    niches: ["agua"],
    slug: "abrazaderas-reparacion",
    name: "Abrazaderas de Reparación",
    order: 3,
    color: "#0d9488", // Industrial Teal
    image: "/productos/categorias/abrazaderas-reparacion.jpeg",
    technicalSheet: "/productos/LISTA DE PRECIOS ABRAZADERAS DE REPARACION LP11-2025.pdf",
    description: "Abrazaderas de acero inoxidable AISI 304 de 1 a 4 bandas para obturación y reparación definitiva de roturas en cañerías bajo presión.",
    subcategories: ["1 Banda", "2 Bandas", "3 Bandas", "Bridada"],
    nameI18n: {
      es: "Abrazaderas de Reparación",
      en: "Stainless Steel Repair Clamps",
      pt: "Abraçadeiras de Reparação",
      zh: "不锈钢管道修补抱箍",
    },
    descriptionI18n: {
      es: "Abrazaderas de acero inoxidable AISI 304 de 1 a 4 bandas para obturación y reparación definitiva de roturas en cañerías bajo presión.",
      en: "AISI 304 stainless steel repair clamps (1 to 4 bands) for sealing and emergency repair of pressurized pipes.",
      pt: "Abraçadeiras de aço inoxidável AISI 304 de 1 a 4 bandas para vedação e reparo definitivo de rompimentos sob pressão.",
      zh: "AISI 304 不锈钢单带至四带修补抱箍，用于承压管道破裂的紧急密封与永久性快速维修。",
    },
    subcategoriesI18n: {
      es: ["1 Banda", "2 Bandas", "3 Bandas", "Bridada"],
      en: ["1 Band", "2 Bands", "3 Bands", "Flanged"],
      pt: ["1 Banda", "2 Bandas", "3 Bandas", "Flangeada"],
      zh: ["单带", "双带", "三带", "带法兰"],
    },
  },
  {
    id: "til",
    niches: ["domiciliaria", "agua"],
    slug: "til",
    name: "TIL - Toma Intradomiciliaria de Línea",
    order: 4,
    color: "#b45309", // Bronze Amber
    image: "/productos/catalogo/3-til/3-til.jpeg",
    technicalSheet: "/productos/LP 09-2024 CAJAS.pdf",
    description: "Toma Intradomiciliaria de Línea homologada DN110 con llave de corte esférica integrada de paso total.",
    subcategories: ["DN110"],
    nameI18n: {
      es: "TIL - Toma Intradomiciliaria de Línea",
      en: "TIL - In-Line Service Connection",
      pt: "TIL - Tomada Intradomiciliária de Linha",
      zh: "TIL 户内入户管线接头",
    },
    descriptionI18n: {
      es: "Toma Intradomiciliaria de Línea homologada DN110 con llave de corte esférica integrada de paso total.",
      en: "Approved DN110 in-line service connection featuring an integrated full-bore ball shut-off valve.",
      pt: "Tomada Intradomiciliária de Linha homologada DN110 com válvula de corte esférica integrada de passagem plena.",
      zh: "DN110 官方认证入户管线接头，内置全通径球形切断阀。",
    },
    subcategoriesI18n: {
      es: ["DN110"],
      en: ["DN110"],
      pt: ["DN110"],
      zh: ["DN110"],
    },
  },
  {
    id: "cinchas",
    niches: ["agua", "saneamiento", "gas"],
    slug: "cinchas",
    name: "Cinchas de Acero Inoxidable",
    order: 5,
    color: "#3b82f6", // Cobalt
    image: "/productos/categorias/cinchas.jpg",
    technicalSheet: "/productos/LP 15-2025-Cincha de Acero Inoxidable.pdf",
    description: "Cinchas de alta tenacidad en acero inoxidable para fijación, sujeción y ajuste de cañerías en obras públicas.",
    subcategories: ["DN50 a DN300", "Ajustables"],
    nameI18n: {
      es: "Cinchas de Acero Inoxidable",
      en: "Stainless Steel Fastening Straps",
      pt: "Cintas de Aço Inoxidável",
      zh: "不锈钢紧固绑带",
    },
    descriptionI18n: {
      es: "Cinchas de alta tenacidad en acero inoxidable para fijación, sujeción y ajuste de cañerías en obras públicas.",
      en: "High-tenacity stainless steel bands and straps for pipe anchoring and securing in civil works.",
      pt: "Cintas de alta tenacidade em aço inox para ancoragem, fixação e travamento de tubulações.",
      zh: "高抗拉强度不锈钢绑带，用于市政管道的牢固固定、锚固与管身抱紧。",
    },
    subcategoriesI18n: {
      es: ["DN50 a DN300", "Ajustables"],
      en: ["DN50 to DN300", "Adjustable"],
      pt: ["DN50 a DN300", "Ajustáveis"],
      zh: ["DN50至DN300", "可调式"],
    },
  },
  {
    id: "cepos",
    niches: ["agua"],
    slug: "cepos",
    name: "Cepos de Corte y Seguridad",
    order: 6,
    color: "#dc2626", // Warning Red
    image: "/productos/categorias/cepos.jpg",
    description: "Dispositivos de seguridad y bloqueo antivandálico para corte y restricción de servicio en medidores de agua.",
    subcategories: ["Antivandálico", "De Corte", "De Restricción"],
    nameI18n: {
      es: "Cepos de Corte y Seguridad",
      en: "Security & Shut-Off Clamps",
      pt: "Cepos de Corte e Segurança",
      zh: "安全切断与防盗闭锁夹",
    },
    descriptionI18n: {
      es: "Dispositivos de seguridad y bloqueo antivandálico para corte y restricción de servicio en medidores de agua.",
      en: "Tamper-evident anti-vandal security clamping devices for water meter flow restriction and shut-off.",
      pt: "Dispositivos de segurança antivandálicos para bloqueio e corte de fornecimento em hidrômetros.",
      zh: "用于水表进出水切断、流量限制与防盗破坏的专用安全闭锁夹具。",
    },
    subcategoriesI18n: {
      es: ["Antivandálico", "De Corte", "De Restricción"],
      en: ["Anti-vandal", "Shut-off", "Restriction"],
      pt: ["Antivandálico", "De Corte", "De Restrição"],
      zh: ["防破坏型", "切断型", "限流型"],
    },
  },
  {
    id: "collar-toma-carga",
    niches: ["agua"],
    slug: "collar-toma-carga",
    name: "Collar Toma en Carga",
    order: 7,
    color: "#0369a1", // Deep Water
    image: "/productos/catalogo/24_collar_toma_en_carga/24_collar_toma_en_carga_1.jpg",
    description: "Dispositivos para perforación y derivación bajo presión hidrostática en cañerías activas sin corte de servicio.",
    subcategories: ["Bajo Presión", "Rápido Acople"],
    nameI18n: {
      es: "Collar Toma en Carga",
      en: "Under-Pressure Hot Tapping Saddles",
      pt: "Colar Tomada em Carga",
      zh: "带压开孔接头套管",
    },
    descriptionI18n: {
      es: "Dispositivos para perforación y derivación bajo presión hidrostática en cañerías activas sin corte de servicio.",
      en: "Fittings for live pipe drilling and tapping under active hydrostatic pressure without service shutdown.",
      pt: "Acessórios para perfuração e derivação sob pressão em redes ativas sem interrupção de abastecimento.",
      zh: "用于在带水运行状态下不停水直接开孔并引出分流支管的特种管件。",
    },
    subcategoriesI18n: {
      es: ["Bajo Presión", "Rápido Acople"],
      en: ["Under Pressure", "Quick Coupling"],
      pt: ["Sob Pressão", "Engate Rápido"],
      zh: ["带压工作", "快速耦合"],
    },
  },
  {
    id: "juntas-reparacion",
    niches: ["agua", "saneamiento"],
    slug: "juntas-reparacion",
    name: "Junta de Reparación",
    order: 8,
    color: "#334155", // Slate
    image: "/productos/catalogo/25_junta_de_reparacion/25_junta_de_reparacion.jpeg",
    description: "Juntas de amplio rango de tolerancia para unión, transición y reparación rápida de tuberías de diferentes materiales.",
    subcategories: ["Amplio Rango"],
    nameI18n: {
      es: "Junta de Reparación",
      en: "Wide-Range Repair Couplings",
      pt: "Junta de Reparação",
      zh: "宽容差管道快速修补接头",
    },
    descriptionI18n: {
      es: "Juntas de amplio rango de tolerancia para unión, transición y reparación rápida de tuberías de diferentes materiales.",
      en: "Wide-tolerance universal couplings for jointing, transitioning, and quick repairs across dissimilar pipe materials.",
      pt: "Juntas de ampla tolerância para união, transição e reparo rápido de tubos de materiais distintos.",
      zh: "具备大公差范围的通用型修补过渡接头，适用于不同材质管材间的密封与快速修复。",
    },
    subcategoriesI18n: {
      es: ["Amplio Rango"],
      en: ["Wide Range"],
      pt: ["Ampla Faixa"],
      zh: ["大公差范围"],
    },
  },
  {
    id: "collar-toma-agua",
    niches: ["agua"],
    slug: "collar-toma-agua",
    name: "Collar de Toma de Agua",
    order: 9,
    color: "#0891b2", // Cyan
    image: "/productos/catalogo/6-collar_de_toma_de_agua/6-collar_de_toma_de_agua.jpg",
    description: "Collares técnicos para derivación domiciliaria y tomas de agua potable con sello elastomérico de estanqueidad.",
    subcategories: ["Agua Potable", "Conexión Rápida"],
    nameI18n: {
      es: "Collar de Toma de Agua",
      en: "Water Service Tapping Saddles",
      pt: "Colar de Tomada de Água",
      zh: "给水接头抱箍",
    },
    descriptionI18n: {
      es: "Collares técnicos para derivación domiciliaria y tomas de agua potable con sello elastomérico de estanqueidad.",
      en: "Technical service saddles for residential potable water tapping with high-integrity elastomeric sealing.",
      pt: "Colares técnicos para ramais prediais de água potável com vedação elastomérica de alto desempenho.",
      zh: "采用优质弹性密封垫圈的给水管网入户引出分支抱箍。",
    },
    subcategoriesI18n: {
      es: ["Agua Potable", "Conexión Rápida"],
      en: ["Potable Water", "Quick Connect"],
      pt: ["Água Potável", "Conexão Rápida"],
      zh: ["饮用水级", "快插式"],
    },
  },
  {
    id: "empalmes-goma-cloacal",
    niches: ["saneamiento"],
    slug: "empalmes-goma-cloacal",
    name: "Empalmes de Goma Cloacal",
    order: 10,
    color: "#78716c", // Warm Stone Gray
    image: "/productos/catalogo/7-emplame_de_goma_cloacal/7-emplame_de_goma_cloacal.jpeg",
    description: "Empalmes elásticos de caucho sintético reforzado para acometidas y redes de saneamiento cloacal por gravedad.",
    subcategories: ["Cloacal", "Vía Pública"],
    nameI18n: {
      es: "Empalmes de Goma Cloacal",
      en: "Flexible Sewer Rubber Couplings",
      pt: "Emendas de Borracha Cloacal",
      zh: "市政排污橡胶柔性接头",
    },
    descriptionI18n: {
      es: "Empalmes elásticos de caucho sintético reforzado para acometidas y redes de saneamiento cloacal por gravedad.",
      en: "Reinforced synthetic elastomer flexible couplings for gravity sewer and stormwater drainage connections.",
      pt: "Emendas flexíveis de elastômero reforçado para ramais e redes coletoras de esgoto sanitário.",
      zh: "用于市政重力流排污与雨水管道柔性连接的高抗撕裂合成橡胶接头。",
    },
    subcategoriesI18n: {
      es: ["Cloacal", "Vía Pública"],
      en: ["Sewer", "Public Utility"],
      pt: ["Esgoto", "Via Pública"],
      zh: ["排污专用", "市政道路"],
    },
  },
  {
    id: "empalmes-goma",
    niches: ["agua"],
    slug: "empalmes-goma",
    name: "Empalmes de Goma Hidráulicos",
    order: 11,
    color: "#0f766e", // Dark Teal
    image: "/productos/catalogo/20-_empalmes_de_goma/1-_100.jpg",
    description: "Empalmes elastoméricos para absorción de vibraciones, dilataciones térmicas y desalineaciones en cañerías.",
    subcategories: ["DN100", "DN150", "DN200"],
    nameI18n: {
      es: "Empalmes de Goma Hidráulicos",
      en: "Hydraulic Rubber Expansion Joints",
      pt: "Emendas de Borracha Hidráulicas",
      zh: "管道减震橡胶接头",
    },
    descriptionI18n: {
      es: "Empalmes elastoméricos para absorción de vibraciones, dilataciones térmicas y desalineaciones en cañerías.",
      en: "Elastomeric pipe couplings engineered to absorb mechanical vibration, thermal expansion, and angular deflection.",
      pt: "Emendas elastoméricas para absorção de vibrações, dilatações térmicas e desalinhamentos de tubos.",
      zh: "用于吸收水泵与管道振动、补偿热胀冷缩及角度偏差的高弹性接头。",
    },
    subcategoriesI18n: {
      es: ["DN100", "DN150", "DN200"],
      en: ["DN100", "DN150", "DN200"],
      pt: ["DN100", "DN150", "DN200"],
      zh: ["DN100", "DN150", "DN200"],
    },
  },
  {
    id: "llaves",
    niches: ["domiciliaria", "agua"],
    slug: "llaves",
    name: "Llaves Esféricas de Polímero",
    order: 12,
    color: "#15803d", // Industrial Green
    image: "/productos/catalogo/8-llaves/1-dn_15_hembra_hebra.jpeg",
    description: "Válvulas esféricas de corte en tecnopolímeros de alta resistencia para redes domiciliarias e intradomiciliarias.",
    subcategories: ["Hembra-Hembra", "Tuerca Loca", "PEAD 25"],
    nameI18n: {
      es: "Llaves Esféricas de Polímero",
      en: "Polymer Ball Shut-Off Valves",
      pt: "Válvulas Esféricas de Polímero",
      zh: "工程塑料球形切断阀",
    },
    descriptionI18n: {
      es: "Válvulas esféricas de corte en tecnopolímeros de alta resistencia para redes domiciliarias e intradomiciliarias.",
      en: "Full-bore quarter-turn polymer ball valves engineered for residential meter connection lines.",
      pt: "Válvulas esféricas de bloqueio em polímeros de engenharia para redes prediais e conexões de hidrômetros.",
      zh: "采用耐腐蚀工程聚合物制造的全通径入户与水表切断球阀。",
    },
    subcategoriesI18n: {
      es: ["Hembra-Hembra", "Tuerca Loca", "PEAD 25"],
      en: ["Female-Female", "Swivel Nut", "HDPE 25"],
      pt: ["Fêmea-Fêmea", "Porca Louca", "PEAD 25"],
      zh: ["双内螺纹", "活接螺母", "PEAD 25"],
    },
  },
  {
    id: "llaves-bronce",
    niches: ["agua"],
    slug: "llaves-bronce",
    name: "Llaves de Bronce Sanitario",
    order: 13,
    color: "#ca8a04", // Bronze Gold
    image: "/productos/catalogo/9-llaves_de_bronce/01-_macho_tl.jpeg",
    description: "Llaves de paso de bronce forjado sanitario para alta presión y condiciones severas de servicio.",
    subcategories: ["Macho x TL", "Polietileno x TL"],
    nameI18n: {
      es: "Llaves de Bronce Sanitario",
      en: "Sanitary Brass Stop Valves",
      pt: "Válvulas de Bronze Sanitário",
      zh: "卫生级黄铜切断阀",
    },
    descriptionI18n: {
      es: "Llaves de paso de bronce forjado sanitario para alta presión y condiciones severas de servicio.",
      en: "Forged sanitary brass stop valves for high pressure and heavy-duty utility distribution points.",
      pt: "Válvulas de retenção e bloqueio em bronze forjado para alta pressão e condições severas de operação.",
      zh: "专为高压工况与苛刻环境打造的锻造卫生级黄铜切断阀。",
    },
    subcategoriesI18n: {
      es: ["Macho x TL", "Polietileno x TL"],
      en: ["Male x Swivel Nut", "PE x Swivel Nut"],
      pt: ["Macho x Porca Louca", "Polietileno x Porca Louca"],
      zh: ["外螺纹x活接", "PE管x活接"],
    },
  },
  {
    id: "kits",
    niches: ["domiciliaria", "agua"],
    slug: "kits",
    name: "Kits de Conexión Domiciliaria",
    order: 14,
    color: "#2563eb", // Royal Blue
    image: "/productos/catalogo/11_kit/2-_con_medidor_con_caja.jpeg",
    technicalSheet: "/productos/Kit Plastico con medidor Plastico.pdf",
    description: "Conjuntos completos homologados integrando medidor volumétrico, válvula de corte, caja y accesorios de montaje.",
    subcategories: ["Con Medidor", "Con Gabinete", "Con Cepo"],
    nameI18n: {
      es: "Kits de Conexión Domiciliaria",
      en: "Residential Service Connection Kits",
      pt: "Kits de Conexão Predial",
      zh: "民用入户水表成套总成",
    },
    descriptionI18n: {
      es: "Conjuntos completos homologados integrando medidor volumétrico, válvula de corte, caja y accesorios de montaje.",
      en: "Comprehensive utility-approved kits integrating volumetric water meters, shut-off valves, boxes, and fittings.",
      pt: "Conjuntos completos certificados integrando hidrômetro volumétrico, válvula de corte, caixa e conexões.",
      zh: "集成了容积式水表、切断阀、保护箱与安装配件的一体化官方认证入户成套组件。",
    },
    subcategoriesI18n: {
      es: ["Con Medidor", "Con Gabinete", "Con Cepo"],
      en: ["With Meter", "With Wall Cabinet", "With Lock Clamp"],
      pt: ["Com Medidor", "Com Gabinete", "Com Cepo"],
      zh: ["含水表", "含壁挂箱", "含防盗夹"],
    },
  },
  {
    id: "niples",
    niches: ["domiciliaria"],
    slug: "niples",
    name: "Niples de Conexión",
    order: 15,
    color: "#475569", // Cold Slate
    image: "/productos/catalogo/2-_niple/2-_niple.jpg",
    technicalSheet: "/productos/LP 09-2024 CAJAS.pdf",
    description: "Niples de polipropileno copolímero DN15 para empalme y conexión en módulos de medición.",
    subcategories: ["DN15"],
    nameI18n: {
      es: "Niples de Conexión",
      en: "Connection Nipples",
      pt: "Nipels de Conexão",
      zh: "管道连接短节 / 对丝",
    },
    descriptionI18n: {
      es: "Niples de polipropileno copolímero DN15 para empalme y conexión en módulos de medición.",
      en: "DN15 copolymer polypropylene pipe nipples for meter module connection and coupling.",
      pt: "Nipels em polipropileno copolímero DN15 para emenda e interligação em caixas de hidrômetros.",
      zh: "DN15 共聚聚丙烯短接件，专用于水表计量模块内的快速对接与装配。",
    },
    subcategoriesI18n: {
      es: ["DN15"],
      en: ["DN15"],
      pt: ["DN15"],
      zh: ["DN15"],
    },
  },
  {
    id: "grupales",
    niches: ["domiciliaria"],
    slug: "grupales",
    name: "Sistemas Grupales",
    order: 16,
    color: "#1e3a8a", // Dark Blue
    image: "/productos/catalogo/22_grupales/grupal_cajas.jpeg",
    description: "Configuraciones integradas de medición, abrazaderas y derivaciones en batería para obras de gran envergadura.",
    subcategories: ["Baterías de Medición", "Sistemas Integrados"],
    nameI18n: {
      es: "Sistemas Grupales",
      en: "Group Metering Systems",
      pt: "Sistemas Coletivos de Medição",
      zh: "集中计量与总成系统",
    },
    descriptionI18n: {
      es: "Configuraciones integradas de medición, abrazaderas y derivaciones en batería para obras de gran envergadura.",
      en: "Integrated collective metering manifolds and grouped network solutions for large civil developments.",
      pt: "Conjuntos integrados de medição coletiva e barramentos para edifícios e grandes loteamentos.",
      zh: "面向大型民用建筑与基建项目的多表集中布置与成套管道集成系统。",
    },
    subcategoriesI18n: {
      es: ["Baterías de Medición", "Sistemas Integrados"],
      en: ["Meter Manifolds", "Integrated Systems"],
      pt: ["Baterias de Medição", "Sistemas Integrados"],
      zh: ["水表集成组", "综合系统"],
    },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCTOS OFICIALES DATA-DRIVEN — PRODELEC
// ─────────────────────────────────────────────────────────────────────────────
export const products: Product[] = [
  // ── 1. CAJAS DE CONEXIÓN Y PROTECCIÓN ──────────────────────────────────────
  {
    id: "c1400cs",
    slug: "caja-conexion-compacta-c1400cs",
    code: "C1400CS",
    categoryId: "cajas-conexion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "400 × 200 × 180 mm",
    diameter: "DN15 a DN25",
    familyColor: "#1a65b5",
    tags: ["homologado", "estandar", "alta_presion"],
    technicalSheet: "/fichas/ficha-tecnica-caja-compacta-homologada-c1400-cs.pdf",
    images: [
      "/productos/fotos/caja-compacta-c1400cs-render.jpg",
      "/productos/fotos/caja-conexion-compacta-c1400cs-1.jpg",
      "/productos/fotos/caja-conexion-compacta-c1400cs-2.jpg",
      "/productos/catalogo/04-cajas/13-compacta_cozzuol_1.jpg",
    ],
    name: "Caja de Conexión Compacta C1400CS",
    description: "Caja de conexión homologada modelo compacto para protección de medidores de agua potable domiciliarios. Resistencia certificada de 3.000 kg.",
    nameI18n: {
      es: "Caja de Conexión Compacta C1400CS",
      en: "Compact Meter Box C1400CS",
      pt: "Caixa de Conexão Compacta C1400CS",
      zh: "紧凑型水表箱 C1400CS",
    },
    descriptionI18n: {
      es: "Caja de conexión homologada modelo compacto para protección de medidores de agua potable domiciliarios. Resistencia certificada de 3.000 kg.",
      en: "Certified compact meter box for residential drinking water meters. Load resistance rated at 3,000 kg.",
      pt: "Caixa de conexão homologada modelo compacto para proteção de hidrômetros residenciais. Resistência comprovada de 3.000 kg.",
      zh: "官方认证紧凑型民用入户水表箱，具有 3000 kg 抗压强度认证。",
    },
    features: [
      "Homologada por las principales prestatarias de agua y saneamiento",
      "Resistencia a la compresión certificada de 3.000 kg (30 kN)",
      "Polipropileno copolímero de alta resistencia con aditivos anti-UV",
      "Cierre de seguridad inviolable y visor de lectura rápido",
    ],

    featuresI18n: {
      es: [
        "Homologada por las principales prestatarias de agua y saneamiento",
        "Resistencia a la compresión certificada de 3.000 kg (30 kN)",
        "Polipropileno copolímero de alta resistencia con aditivos anti-UV",
        "Cierre de seguridad inviolable y visor de lectura rápido",
      ],
      en: [
        "Approved by major water and sanitation utilities",
        "Certified compressive strength of 3,000 kg (30 kN)",
        "High-strength copolymer polypropylene with UV stabilizers",
        "Tamper-proof safety closure with quick-reading window",
      ],
      pt: [
        "Homologada pelas principais concessionárias de água e saneamento",
        "Resistência à compressão certificada de 3.000 kg (30 kN)",
        "Polipropileno copolímero de alta resistência com aditivos anti-UV",
        "Fecho de segurança inviolável e visor de leitura rápida",
      ],
      zh: [
        "获得主要供水与污水处理机构认证",
        "3000 kg (30 kN) 抗压强度认证",
        "高强度共聚聚丙烯，含抗紫外线添加剂",
        "防拆安全锁闭结构，带快速读表面板",
      ],
    },
    specs: [
      { label: "Dimensiones", value: "400 × 200 × 180 mm" },
      { label: "Resistencia Mecánica", value: "3.000 Kg (30 kN)" },
      { label: "Material", value: "Polipropileno Copolímero con UV" },
      { label: "Norma", value: "IRAM / ISO 9001" },
    ],

    specsI18n: {
      es: [
        { label: "Dimensiones", value: "400 × 200 × 180 mm" },
        { label: "Resistencia Mecánica", value: "3.000 Kg (30 kN)" },
        { label: "Material", value: "Polipropileno Copolímero con UV" },
        { label: "Norma", value: "IRAM / ISO 9001" },
      ],
      en: [
        { label: "Dimensions", value: "400 × 200 × 180 mm" },
        { label: "Mechanical Strength", value: "3.000 Kg (30 kN)" },
        { label: "Material", value: "Copolymer Polypropylene with UV" },
        { label: "Standard", value: "IRAM / ISO 9001" },
      ],
      pt: [
        { label: "Dimensões", value: "400 × 200 × 180 mm" },
        { label: "Resistência Mecânica", value: "3.000 Kg (30 kN)" },
        { label: "Material", value: "Polipropileno Copolímero com UV" },
        { label: "Norma", value: "IRAM / ISO 9001" },
      ],
      zh: [
        { label: "尺寸", value: "400 × 200 × 180 mm" },
        { label: "机械强度", value: "3.000 Kg (30 kN)" },
        { label: "材料", value: "含抗紫外线共聚聚丙烯" },
        { label: "标准", value: "IRAM / ISO 9001" },
      ],
    },
  },
  {
    id: "c2200cs",
    slug: "caja-conexion-reducida-c2200cs",
    code: "C2200CS",
    categoryId: "cajas-conexion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "200 × 200 × 180 mm",
    diameter: "DN15",
    familyColor: "#1a65b5",
    tags: ["homologado", "estandar"],
    images: [
      "/productos/fotos/caja-reducida-c2200cs-render.jpg",
      "/productos/fotos/caja-conexion-reducida-c2200cs-1.jpg",
      "/productos/catalogo/04-cajas/6_-_reducida_1.jpg",
    ],
    name: "Caja de Conexión Reducida C2200CS",
    description: "Caja de conexión homologada modelo reducido 200x200x180 mm para veredas de espacio restringido. Resistencia de 1.500 kg.",
    nameI18n: {
      es: "Caja de Conexión Reducida C2200CS",
      en: "Reduced Meter Box C2200CS",
      pt: "Caixa de Conexão Reduzida C2200CS",
      zh: "微型紧凑接线箱 C2200CS",
    },
    descriptionI18n: {
      es: "Caja de conexión homologada modelo reducido 200x200x180 mm para veredas de espacio restringido. Resistencia de 1.500 kg.",
      en: "Approved reduced 200x200x180 mm box for narrow sidewalks and compact meter installations. 1,500 kg load capacity.",
      pt: "Caixa de conexão homologada modelo reduzido 200x200x180 mm para calçadas estreitas. Capacidade de 1.500 kg.",
      zh: "200x200x180 mm 微型紧凑保护箱，专用于狭窄人行道水表安装，抗压承载 1500 kg。",
    },
    features: [
      "Homologada para instalaciones en veredas con espacio acotado",
      "Resistencia certificada de 1.500 kg",
      "Tapa antideslizante con inscripción técnica oficial",
    ],

    featuresI18n: {
      es: [
        "Homologada para instalaciones en veredas con espacio acotado",
        "Resistencia certificada de 1.500 kg",
        "Tapa antideslizante con inscripción técnica oficial",
      ],
      en: [
        "Approved for installations on sidewalks with limited space",
        "Certified load resistance of 1,500 kg",
        "Anti-slip cover with official technical markings",
      ],
      pt: [
        "Homologada para instalações em calçadas com espaço limitado",
        "Resistência certificada de 1.500 kg",
        "Tampa antiderrapante com inscrição técnica oficial",
      ],
      zh: [
        "适用于空间受限的人行道安装，已获认证",
        "1500 kg 认证抗压强度",
        "防滑盖板，带官方技术标识",
      ],
    },
    specs: [
      { label: "Dimensiones", value: "200 × 200 × 180 mm" },
      { label: "Resistencia", value: "1.500 Kg" },
      { label: "Material", value: "Polímero de Ingeniería" },
    ],

    specsI18n: {
      es: [
        { label: "Dimensiones", value: "200 × 200 × 180 mm" },
        { label: "Resistencia", value: "1.500 Kg" },
        { label: "Material", value: "Polímero de Ingeniería" },
      ],
      en: [
        { label: "Dimensions", value: "200 × 200 × 180 mm" },
        { label: "Strength", value: "1.500 Kg" },
        { label: "Material", value: "Engineering Polymer" },
      ],
      pt: [
        { label: "Dimensões", value: "200 × 200 × 180 mm" },
        { label: "Resistência", value: "1.500 Kg" },
        { label: "Material", value: "Polímero de Engenharia" },
      ],
      zh: [
        { label: "尺寸", value: "200 × 200 × 180 mm" },
        { label: "抗压强度", value: "1.500 Kg" },
        { label: "材料", value: "工程聚合物" },
      ],
    },
  },
  {
    id: "c11530cs",
    slug: "caja-recta-alta-c11530cs",
    code: "C11530CS",
    categoryId: "cajas-conexion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "532 × 292 × 305 mm",
    diameter: "DN25 a DN50",
    familyColor: "#1a65b5",
    tags: ["homologado", "alta_presion"],
    technicalSheet: "/fichas/ficha-tecnica-caja-recta-baja-homologada-c11530-cs.pdf",
    images: [
      "/productos/fotos/caja-recta-alta-c11530cs-1.jpg",
      "/productos/fotos/caja-recta-alta-c11530cs-2.jpg",
      "/productos/catalogo/04-cajas/16_-recta_alta.jpg",
    ],
    name: "Caja Recta Alta C11530CS",
    description: "Caja recta de gran capacidad para acometidas comerciales e industriales. Medidas 532x292x305 mm con resistencia de 3.000 kg.",
    nameI18n: {
      es: "Caja Recta Alta C11530CS",
      en: "Deep Straight Meter Enclosure C11530CS",
      pt: "Caixa Reta Alta C11530CS",
      zh: "高深型直通接线箱 C11530CS",
    },
    descriptionI18n: {
      es: "Caja recta de gran capacidad para acometidas comerciales e industriales. Medidas 532x292x305 mm con resistencia de 3.000 kg.",
      en: "High-capacity enclosure for commercial and industrial service lines. Dimensions 532x292x305 mm, 3,000 kg load rating.",
      pt: "Caixa de alta capacidade para ligações comerciais e industriais. Dimensões 532x292x305 mm, capacidade 3.000 kg.",
      zh: "大容量工商业给水管道箱，尺寸 532x292x305 mm，承载等级 3000 kg。",
    },
    features: [
      "Apta para medidores de mayor caudal (DN25 a DN50)",
      "Marco reforzado para calzadas y veredas de alto tránsito",
      "Homologada bajo norma técnica prestataria",
    ],

    featuresI18n: {
      es: [
        "Apta para medidores de mayor caudal (DN25 a DN50)",
        "Marco reforzado para calzadas y veredas de alto tránsito",
        "Homologada bajo norma técnica prestataria",
      ],
      en: [
        "Suitable for higher-flow meters (DN25 to DN50)",
        "Reinforced frame for high-traffic roadways and sidewalks",
        "Certified under utility technical standards",
      ],
      pt: [
        "Adequada para hidrômetros de maior vazão (DN25 a DN50)",
        "Moldura reforçada para vias e calçadas de alto tráfego",
        "Homologada conforme norma técnica da concessionária",
      ],
      zh: [
        "适用于大流量水表（DN25 至 DN50）",
        "加固框体，适用于高流量车道与人行道",
        "符合水务公司技术标准并获得认证",
      ],
    },
    specs: [
      { label: "Dimensiones", value: "532 × 292 × 305 mm" },
      { label: "Resistencia", value: "3.000 Kg" },
      { label: "Material", value: "PP Copolímero Reforzado" },
    ],

    specsI18n: {
      es: [
        { label: "Dimensiones", value: "532 × 292 × 305 mm" },
        { label: "Resistencia", value: "3.000 Kg" },
        { label: "Material", value: "PP Copolímero Reforzado" },
      ],
      en: [
        { label: "Dimensions", value: "532 × 292 × 305 mm" },
        { label: "Strength", value: "3.000 Kg" },
        { label: "Material", value: "Reinforced PP Copolymer" },
      ],
      pt: [
        { label: "Dimensões", value: "532 × 292 × 305 mm" },
        { label: "Resistência", value: "3.000 Kg" },
        { label: "Material", value: "PP Copolímero Reforçado" },
      ],
      zh: [
        { label: "尺寸", value: "532 × 292 × 305 mm" },
        { label: "抗压强度", value: "3.000 Kg" },
        { label: "材料", value: "增强型 PP 共聚物" },
      ],
    },
  },
  {
    id: "c4200cslc",
    slug: "caja-cloacal-c4200cslc",
    code: "C4200CSLC",
    categoryId: "cajas-conexion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "200 × 200 × 180 mm",
    diameter: "DN110",
    familyColor: "#1a65b5",
    tags: ["homologado", "cloacal"],
    technicalSheet: "/fichas/ficha-tecnica-caja-cx-cloacal-homologada-c4200-cslc.pdf",
    images: [
      "/productos/fotos/caja-cloacal-c4200cslc-render.jpg",
      "/productos/fotos/caja-cloacal-brasero-1.jpg",
      "/productos/catalogo/04-cajas/7-_cloacal_1.jpg",
      "/productos/catalogo/04-cajas/7-_cloacal_2.jpg",
    ],
    name: "Caja Cloacal DN110 C4200CSLC",
    description: "Caja de inspección cloacal homologada con pasaje para cañería DN110. Resistencia certificada de 1.500 kg.",
    nameI18n: {
      es: "Caja Cloacal DN110 C4200CSLC",
      en: "Sewer Inspection Box DN110 C4200CSLC",
      pt: "Caixa de Inspeção de Esgoto DN110 C4200CSLC",
      zh: "DN110 市政排污检查箱 C4200CSLC",
    },
    descriptionI18n: {
      es: "Caja de inspección cloacal homologada con pasaje para cañería DN110. Resistencia certificada de 1.500 kg.",
      en: "Certified sewer access box designed for DN110 drainage lines. Compressive strength: 1,500 kg.",
      pt: "Caixa de inspeção de esgoto certificada para ramais DN110. Resistência à compressão: 1.500 kg.",
      zh: "官方认证排污检查箱，适配 DN110 排污管道，抗压强度达 1500 kg。",
    },
    features: [
      "Apertura para pasaje directo de caño cloacal DN110",
      "Tapa con grabado reglamentario Cloacal",
      "Material químicamente resistente a efluentes",
    ],

    featuresI18n: {
      es: [
        "Apertura para pasaje directo de caño cloacal DN110",
        "Tapa con grabado reglamentario Cloacal",
        "Material químicamente resistente a efluentes",
      ],
      en: [
        "Opening for direct DN110 sewer pipe passage",
        "Cover with official sewer system markings",
        "Chemically resistant material for wastewater",
      ],
      pt: [
        "Abertura para passagem direta de tubo de esgoto DN110",
        "Tampa com gravação regulamentar de esgoto",
        "Material quimicamente resistente a efluentes",
      ],
      zh: [
        "预留 DN110 污水管直通开口",
        "盖板带污水系统规定标识",
        "耐污水化学腐蚀材料",
      ],
    },
    specs: [
      { label: "Dimensiones", value: "200 × 200 × 180 mm" },
      { label: "Paso Cañería", value: "DN110" },
      { label: "Resistencia", value: "1.500 Kg" },
    ],

    specsI18n: {
      es: [
        { label: "Dimensiones", value: "200 × 200 × 180 mm" },
        { label: "Paso Cañería", value: "DN110" },
        { label: "Resistencia", value: "1.500 Kg" },
      ],
      en: [
        { label: "Dimensions", value: "200 × 200 × 180 mm" },
        { label: "Pipe Passage", value: "DN110" },
        { label: "Strength", value: "1.500 Kg" },
      ],
      pt: [
        { label: "Dimensões", value: "200 × 200 × 180 mm" },
        { label: "Passagem de Tubulação", value: "DN110" },
        { label: "Resistência", value: "1.500 Kg" },
      ],
      zh: [
        { label: "尺寸", value: "200 × 200 × 180 mm" },
        { label: "管道通行口径", value: "DN110" },
        { label: "抗压强度", value: "1.500 Kg" },
      ],
    },
  },
  {
    id: "c6200cslve",
    slug: "brasero-valvula-esclusa-c6200cslve",
    code: "C6200CSLVE",
    categoryId: "cajas-conexion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "200 × 200 × 180 mm",
    diameter: "DN15 a DN50",
    familyColor: "#1a65b5",
    tags: ["homologado", "estandar"],
    images: [
      "/productos/catalogo/04-cajas/9-_ve_1.jpg",
      "/productos/catalogo/04-cajas/9-_ve_2.jpg",
    ],
    name: "Brasero para Válvula Esclusa C6200CSLVE",
    description: "Caja protectora homologada tipo brasero para operación y maniobra de válvulas esclusas subterráneas.",
    nameI18n: {
      es: "Brasero para Válvula Esclusa C6200CSLVE",
      en: "Gate Valve Surface Box C6200CSLVE",
      pt: "Caixa para Válvula Gaveta C6200CSLVE",
      zh: "地下闸阀专用操作保护箱 C6200CSLVE",
    },
    descriptionI18n: {
      es: "Caja protectora homologada tipo brasero para operación y maniobra de válvulas esclusas subterráneas.",
      en: "Certified surface box engineered for underground gate valve access and operation.",
      pt: "Caixa protetora homologada para operação e manobra de válvulas de gaveta subterrâneas.",
      zh: "用于地下埋地闸阀检修、开关与操作的标准地表保护箱体。",
    },
    features: [
      "Tapa de fácil apertura para llave de maniobra T",
      "Cuerpo indeformable resistente a cargas vehiculares",
    ],

    featuresI18n: {
      es: [
        "Tapa de fácil apertura para llave de maniobra T",
        "Cuerpo indeformable resistente a cargas vehiculares",
      ],
      en: [
        "Easy-open cover for T-key operation",
        "Deformation-resistant body for vehicle loads",
      ],
      pt: [
        "Tampa de fácil abertura para chave de manobra T",
        "Corpo indeformável resistente a cargas de veículos",
      ],
      zh: [
        "便于 T 型钥匙开启的盖板",
        "抗变形主体，可承受车辆荷载",
      ],
    },
    specs: [
      { label: "Dimensiones", value: "200 × 200 × 180 mm" },
      { label: "Resistencia", value: "1.500 Kg" },
    ],

    specsI18n: {
      es: [
        { label: "Dimensiones", value: "200 × 200 × 180 mm" },
        { label: "Resistencia", value: "1.500 Kg" },
      ],
      en: [
        { label: "Dimensions", value: "200 × 200 × 180 mm" },
        { label: "Strength", value: "1.500 Kg" },
      ],
      pt: [
        { label: "Dimensões", value: "200 × 200 × 180 mm" },
        { label: "Resistência", value: "1.500 Kg" },
      ],
      zh: [
        { label: "尺寸", value: "200 × 200 × 180 mm" },
        { label: "抗压强度", value: "1.500 Kg" },
      ],
    },
  },
  {
    id: "c10500cs",
    slug: "gabinete-pared-c10500cs",
    code: "C10500CS",
    categoryId: "cajas-conexion",
    homologado: true,
    isNew: true,
    inStock: true,
    sizeInfo: "505 × 161 × 360 mm",
    diameter: "DN15 a DN20",
    familyColor: "#1a65b5",
    tags: ["homologado", "estandar"],
    technicalSheet: "/fichas/ficha-tecnica-caja-gabinete-c10500-cs.pdf",
    images: [
      "/productos/fotos/gabinete-pared-c10500cs-1.jpg",
      "/productos/fotos/gabinete-pared-c10500cs-2.jpg",
      "/productos/catalogo/04-cajas/14_-_pared_1.jpg",
    ],
    name: "Gabinete de Pared para Medidor C10500CS",
    description: "Gabinete de embutir en pared homologado para alojar y proteger medidor volumétrico, válvula de corte y antirretorno.",
    nameI18n: {
      es: "Gabinete de Pared para Medidor C10500CS",
      en: "Recessed Wall Meter Cabinet C10500CS",
      pt: "Gabinete de Parede para Hidrômetro C10500CS",
      zh: "壁嵌式水表箱 C10500CS",
    },
    descriptionI18n: {
      es: "Gabinete de embutir en pared homologado para alojar y proteger medidor volumétrico, válvula de corte y antirretorno.",
      en: "Approved in-wall cabinet to enclose and protect volumetric water meters, shut-off, and non-return valves.",
      pt: "Gabinete de embutir certificado para abrigar e proteger hidrômetros, válvulas de corte e antirretorno.",
      zh: "官方认证嵌入式墙体箱，用于内置容积式水表、切断球阀与止回阀。",
    },
    features: [
      "Poliamida 6.6 con 30% de fibra de vidrio y aditivos UV",
      "Bisagra y cerradura reforzada antivandálica",
      "Apto para redes de agua nuevas o existentes",
    ],

    featuresI18n: {
      es: [
        "Poliamida 6.6 con 30% de fibra de vidrio y aditivos UV",
        "Bisagra y cerradura reforzada antivandálica",
        "Apto para redes de agua nuevas o existentes",
      ],
      en: [
        "Polyamide 6.6 with 30% glass fiber and UV stabilizers",
        "Reinforced hinge and anti-vandal lock",
        "Suitable for new or existing water networks",
      ],
      pt: [
        "Poliamida 6.6 com 30% de fibra de vidro e aditivos UV",
        "Dobradiça e fechadura reforçadas anti-vandalismo",
        "Adequado para redes de água novas ou existentes",
      ],
      zh: [
        "聚酰胺 6.6，含 30% 玻璃纤维及抗紫外线添加剂",
        "加固铰链与防破坏锁具",
        "适用于新建或既有供水网络",
      ],
    },
    specs: [
      { label: "Dimensiones", value: "505 × 161 × 360 mm" },
      { label: "Material", value: "PA 6.6 + 30% FV" },
      { label: "Presión Nominal", value: "PN 16" },
    ],

    specsI18n: {
      es: [
        { label: "Dimensiones", value: "505 × 161 × 360 mm" },
        { label: "Material", value: "PA 6.6 + 30% FV" },
        { label: "Presión Nominal", value: "PN 16" },
      ],
      en: [
        { label: "Dimensions", value: "505 × 161 × 360 mm" },
        { label: "Material", value: "PA 6.6 + 30% Glass Fiber" },
        { label: "Nominal Pressure", value: "PN 16" },
      ],
      pt: [
        { label: "Dimensões", value: "505 × 161 × 360 mm" },
        { label: "Material", value: "PA 6.6 + 30% Fibra de Vidro" },
        { label: "Pressão Nominal", value: "PN 16" },
      ],
      zh: [
        { label: "尺寸", value: "505 × 161 × 360 mm" },
        { label: "材料", value: "PA 6.6 + 30% 玻纤" },
        { label: "公称压力", value: "PN 16" },
      ],
    },
  },

  // ── 2. ABRAZADERAS DE DERIVACIÓN ───────────────────────────────────────────
  {
    id: "abd-estandar",
    slug: "abrazadera-derivacion-estandar",
    code: "ABD-EST",
    categoryId: "abrazaderas-derivacion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Para cañería de 50mm a 160mm",
    diameter: "50mm a 160mm",
    familyColor: "#0284c7",
    tags: ["homologado", "estandar", "doble_bulon"],
    technicalSheet: "/fichas/ficha-tecnica-abrazadera-derivacion-pp-standard.pdf",
    images: [
      "/productos/catalogo/5-abrazadera_de_derivacion/5-abrazadera_de_derivacion_1.jpg",
      "/productos/catalogo/5-abrazadera_de_derivacion/5-abrazadera_de_derivacion_2.jpg",
      "/productos/fotos/abrazadera-derivacion-frente.jpg",
      "/productos/catalogo/5-abrazadera_de_derivacion/5-abrazadera_de_derivacion_3.jpg",
    ],
    name: "Abrazadera de Derivación Estándar",
    description: "Abrazadera homologada de doble bulón para derivaciones domiciliarias en redes de distribución de agua potable.",
    nameI18n: {
      es: "Abrazadera de Derivación Estándar",
      en: "Standard Service Tapping Saddle",
      pt: "Abraçadeira de Derivação Padrão",
      zh: "标准双螺栓分流抱箍",
    },
    descriptionI18n: {
      es: "Abrazadera homologada de doble bulón para derivaciones domiciliarias en redes de distribución de agua potable.",
      en: "Approved double-bolt tapping saddle for residential water network service connections.",
      pt: "Abraçadeira homologada de parafuso duplo para ligações prediais em redes de água potável.",
      zh: "官方认证双螺栓分流鞍座，专用于城镇饮用水管网民用支管开孔接驳。",
    },
    features: [
      "Homologada por prestatarias de agua",
      "Bulonería de acero zincado de alta resistencia mecánica",
      "Junta elastomérica con labio de estanqueidad autoajustable",
    ],

    featuresI18n: {
      es: [
        "Homologada por prestatarias de agua",
        "Bulonería de acero zincado de alta resistencia mecánica",
        "Junta elastomérica con labio de estanqueidad autoajustable",
      ],
      en: [
        "Approved by water utilities",
        "High-strength galvanized steel bolts",
        "Elastomeric gasket with self-adjusting sealing lip",
      ],
      pt: [
        "Homologada por concessionárias de água",
        "Parafusos de aço zincado de alta resistência mecânica",
        "Junta elastomérica com lábio de vedação autoajustável",
      ],
      zh: [
        "获得供水机构认证",
        "高强度镀锌钢制紧固件",
        "弹性密封垫，带自调式密封唇",
      ],
    },
    specs: [
      { label: "Salida Roscada", value: "1/2\", 3/4\", 1\" BSP" },
      { label: "Material", value: "Polipropileno Técnico + Inox/Zinc" },
      { label: "Presión de Trabajo", value: "PN 16 bar" },
    ],

    specsI18n: {
      es: [
        { label: "Salida Roscada", value: "1/2\", 3/4\", 1\" BSP" },
        { label: "Material", value: "Polipropileno Técnico + Inox/Zinc" },
        { label: "Presión de Trabajo", value: "PN 16 bar" },
      ],
      en: [
        { label: "Pipe Diameters", value: "50mm to 160mm" },
        { label: "Threaded Outlet", value: "1/2\", 3/4\", 1\" BSP" },
        { label: "Material", value: "Technical Polypropylene + Stainless/Galvanized Steel" },
        { label: "Working Pressure", value: "PN 16 bar" },
      ],
      pt: [
        { label: "Saída Rosqueada", value: "1/2\", 3/4\", 1\" BSP" },
        { label: "Material", value: "Polipropileno Técnico + Inox/Zinco" },
        { label: "Pressão de Trabalho", value: "PN 16 bar" },
      ],
      zh: [
        { label: "管径", value: "50mm 至 160mm" },
        { label: "螺纹出口", value: "1/2\"、3/4\"、1\" BSP" },
        { label: "材料", value: "工程聚丙烯 + 不锈钢/镀锌" },
        { label: "工作压力", value: "PN 16 bar" },
      ],
    },
  },
  {
    id: "abd-inserto",
    slug: "abrazadera-derivacion-inserto",
    code: "ABD-INS",
    categoryId: "abrazaderas-derivacion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Para cañería de 63mm a 160mm",
    diameter: "63mm a 160mm",
    familyColor: "#0284c7",
    tags: ["homologado", "inserto", "doble_bulon"],
    images: [
      "/productos/fotos/abrazadera-derivacion-inserto-hd.jpg",
    ],
    name: "Abrazadera de Derivación con Inserto",
    description: "Abrazadera con inserto roscado metálico para conexiones de alta exigencia mecánica y prevención de desgaste en la rosca.",
    nameI18n: {
      es: "Abrazadera de Derivación con Inserto",
      en: "Tapping Saddle with Metal Insert",
      pt: "Abraçadeira de Derivação com Inserto",
      zh: "带金属内嵌螺纹分流抱箍",
    },
    descriptionI18n: {
      es: "Abrazadera con inserto roscado metálico para conexiones de alta exigencia mecánica y prevención de desgaste en la rosca.",
      en: "Saddle featuring a metal threaded insert for high mechanical demand and thread stripping prevention.",
      pt: "Abraçadeira com inserto metálico rosqueado para máxima resistência mecânica e proteção da rosca.",
      zh: "内置耐磨金属螺纹嵌件，有效防止螺牙滑丝，耐受高机械负荷与振动。",
    },
    features: [
      "Inserto reforzado integrado en la inyección",
      "Garantía total de estanqueidad bajo presiones cíclicas",
      "Bulonería tratada contra la corrosión galvánica",
    ],

    featuresI18n: {
      es: [
        "Inserto reforzado integrado en la inyección",
        "Garantía total de estanqueidad bajo presiones cíclicas",
        "Bulonería tratada contra la corrosión galvánica",
      ],
      en: [
        "Reinforced insert integrally molded in",
        "Complete sealing under cyclic pressure",
        "Bolts treated against galvanic corrosion",
      ],
      pt: [
        "Inserto reforçado integrado na injeção",
        "Garantia total de vedação sob pressões cíclicas",
        "Parafusos tratados contra corrosão galvânica",
      ],
      zh: [
        "注塑一体成型加固嵌件",
        "循环压力下完全密封",
        "紧固件经电化学腐蚀防护处理",
      ],
    },
    specs: [
      { label: "Inserto", value: "Bronce / Latón Sanitario" },
      { label: "Presión", value: "PN 16 bar" },
    ],

    specsI18n: {
      es: [
        { label: "Inserto", value: "Bronce / Latón Sanitario" },
        { label: "Presión", value: "PN 16 bar" },
      ],
      en: [
        { label: "Diameters", value: "63mm to 160mm" },
        { label: "Insert", value: "Sanitary Bronze / Brass" },
        { label: "Pressure", value: "PN 16 bar" },
      ],
      pt: [
        { label: "Inserto", value: "Bronze / Latão Sanitário" },
        { label: "Pressão", value: "PN 16 bar" },
      ],
      zh: [
        { label: "直径", value: "63mm 至 160mm" },
        { label: "嵌件", value: "卫生级青铜/黄铜" },
        { label: "压力", value: "PN 16 bar" },
      ],
    },
  },
  {
    id: "abd-racor-bronce",
    slug: "abrazadera-racor-bronce",
    code: "ABD-RAC-BR",
    categoryId: "abrazaderas-derivacion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Para cañería de 63mm a 160mm",
    diameter: "63mm a 160mm",
    familyColor: "#0284c7",
    tags: ["homologado", "racor_bronce", "alta_presion"],
    // Ficha del modelo "Abrazadera Derivación ABS Estandar + Racord Bronce"
    // (código de plano ADA-ERB). Es la variante sin inserto, que es la que
    // corresponde a este producto (racor de bronce sobre abrazadera estándar).
    technicalSheet: "/fichas/ficha-tecnica-abrazadera-derivacion-abs-estandar-con-racord-bronce.pdf",
    images: [
      "/productos/fotos/abrazadera-derivacion-racor-bronce-hd.jpg",
    ],
    name: "Abrazadera con Racor de Bronce",
    description: "Abrazadera de derivación con racor de acople rápido en bronce sanitario incorporado para caños de polietileno PEAD.",
    nameI18n: {
      es: "Abrazadera con Racor de Bronce",
      en: "Tapping Saddle with Brass Connector",
      pt: "Abraçadeira com Conexão de Bronze",
      zh: "带黄铜直连管件分流抱箍",
    },
    descriptionI18n: {
      es: "Abrazadera de derivación con racor de acople rápido en bronce sanitario incorporado para caños de polietileno PEAD.",
      en: "Tapping saddle with integrated sanitary brass compression fitting for direct connection to HDPE pipes.",
      pt: "Abraçadeira de derivação com conexão em latão sanitário para ligação direta a tubos de PEAD.",
      zh: "配有一体化卫生级黄铜锁紧快接，可直接与 PEAD 聚乙烯管稳固紧固连接。",
    },
    features: [
      "Racor de bronce sanitario para acople directo a caño de 20 o 25 mm",
      "Elimina accesorios intermediarios reduciendo puntos potenciales de fuga",
      "Homologada por prestatarias para pliegos de agua potable",
    ],

    featuresI18n: {
      es: [
        "Racor de bronce sanitario para acople directo a caño de 20 o 25 mm",
        "Elimina accesorios intermediarios reduciendo puntos potenciales de fuga",
        "Homologada por prestatarias para pliegos de agua potable",
      ],
      en: [
        "Sanitary brass fitting for direct connection to 20 or 25 mm pipe",
        "Eliminates intermediate fittings, reducing potential leak points",
        "Utility-approved for drinking water tender specifications",
      ],
      pt: [
        "Conexão de latão sanitário para acoplamento direto a tubo de 20 ou 25 mm",
        "Elimina acessórios intermediários, reduzindo pontos potenciais de vazamento",
        "Homologada por concessionárias para editais de água potável",
      ],
      zh: [
        "卫生级黄铜接头，可直接连接 20 或 25 mm 管道",
        "无需中间配件，减少潜在泄漏点",
        "获供水机构认证，符合饮用水招标文件要求",
      ],
    },
    specs: [
      { label: "Salida", value: "Racor Bronce para PEAD 20 / 25 mm" },
      { label: "Norma", value: "IRAM / ISO 9001" },
    ],

    specsI18n: {
      es: [
        { label: "Salida", value: "Racor Bronce para PEAD 20 / 25 mm" },
        { label: "Norma", value: "IRAM / ISO 9001" },
      ],
      en: [
        { label: "Pipe Diameters", value: "63mm to 160mm" },
        { label: "Outlet", value: "Brass Fitting for PE 20 / 25 mm" },
        { label: "Standard", value: "IRAM / ISO 9001" },
      ],
      pt: [
        { label: "Saída", value: "Conexão de Latão para PEAD 20 / 25 mm" },
        { label: "Norma", value: "IRAM / ISO 9001" },
      ],
      zh: [
        { label: "管径", value: "63mm 至 160mm" },
        { label: "出口", value: "黄铜接头，适用于 PE 20 / 25 mm" },
        { label: "标准", value: "IRAM / ISO 9001" },
      ],
    },
  },

  // ── 3. ABRAZADERAS DE REPARACIÓN ────────────────────────────────────────────
  {
    id: "rep-1b",
    slug: "abrazadera-reparacion-1-banda",
    code: "REP-1B",
    categoryId: "abrazaderas-reparacion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Según diámetro de cañería | 1 Banda",
    diameter: "Consultar rango disponible",
    familyColor: "#0d9488",
    tags: ["homologado", "acero_inox", "alta_presion"],
    technicalSheet: "/fichas/ficha-tecnica-abrazadera-reparacion.pdf",
    images: [
      "/productos/fotos/abrazadera-reparacion-1-banda.jpg",
    ],
    name: "Abrazadera de Reparación 1 Banda",
    description: "Abrazadera de reparación de 1 banda en acero inoxidable para sellado rápido y definitivo de fugas en cañerías. Disponible en distintos rangos de diámetro según aplicación.",
    nameI18n: {
      es: "Abrazadera de Reparación 1 Banda",
      en: "Single Band Repair Clamp",
      pt: "Abraçadeira de Reparação 1 Banda",
      zh: "单带修补抱箍",
    },
    descriptionI18n: {
      es: "Abrazadera de reparación de 1 banda en acero inoxidable para sellado rápido y definitivo de fugas en cañerías. Disponible en distintos rangos de diámetro según aplicación.",
      en: "Single-band stainless steel repair clamp for fast, permanent sealing of pipe leaks. Available in different diameter ranges depending on application.",
      pt: "Abraçadeira de reparação de 1 banda em aço inoxidável para vedação rápida e definitiva de vazamentos em tubulações. Disponível em diferentes faixas de diâmetro conforme a aplicação.",
      zh: "单带不锈钢修补抱箍，用于管道渗漏的快速永久密封。可按应用提供不同直径范围。",
    },
    features: [
      "Banda en acero inoxidable AISI 304 de alta resistencia",
      "Guarnición de goma NBR apta para agua potable",
      "Instalación rápida sin necesidad de cortar el servicio",
    ],
    featuresI18n: {
      es: [
        "Banda en acero inoxidable AISI 304 de alta resistencia",
        "Guarnición de goma NBR apta para agua potable",
        "Instalación rápida sin necesidad de cortar el servicio",
      ],
      en: [
        "High-strength AISI 304 stainless steel band",
        "NBR rubber gasket suitable for drinking water",
        "Quick installation without shutting off service",
      ],
      pt: [
        "Banda em aço inoxidável AISI 304 de alta resistência",
        "Guarnição de borracha NBR apta para água potável",
        "Instalação rápida sem necessidade de cortar o serviço",
      ],
      zh: [
        "高强度 AISI 304 不锈钢带",
        "适用于饮用水的 NBR 橡胶密封垫",
        "安装快捷，无需停水",
      ],
    },
    specs: [
      { label: "Tipo", value: "1 Banda" },
      { label: "Material Banda", value: "Acero Inoxidable AISI 304" },
      { label: "Guarnición", value: "Goma NBR apta para agua potable" },
      { label: "Aplicación", value: "Reparación de fugas en cañerías" },
    ],
    specsI18n: {
      es: [
        { label: "Tipo", value: "1 Banda" },
        { label: "Material Banda", value: "Acero Inoxidable AISI 304" },
        { label: "Guarnición", value: "Goma NBR apta para agua potable" },
        { label: "Aplicación", value: "Reparación de fugas en cañerías" },
      ],
      en: [
        { label: "Type", value: "1 Band" },
        { label: "Band Material", value: "AISI 304 Stainless Steel" },
        { label: "Gasket", value: "NBR rubber suitable for drinking water" },
        { label: "Application", value: "Pipe leak repair" },
      ],
      pt: [
        { label: "Tipo", value: "1 Banda" },
        { label: "Material da Banda", value: "Aço Inoxidável AISI 304" },
        { label: "Guarnição", value: "Borracha NBR apta para água potável" },
        { label: "Aplicação", value: "Reparo de vazamentos em tubulações" },
      ],
      zh: [
        { label: "类型", value: "1 条带" },
        { label: "带材", value: "AISI 304 不锈钢" },
        { label: "密封垫", value: "适用于饮用水的 NBR 橡胶" },
        { label: "应用", value: "管道渗漏修补" },
      ],
    },
  },
  {
    id: "rep-2b",
    slug: "abrazadera-reparacion-2-bandas",
    code: "REP-2B",
    categoryId: "abrazaderas-reparacion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Según diámetro de cañería | 2 Bandas",
    diameter: "Consultar rango disponible",
    familyColor: "#0d9488",
    tags: ["homologado", "acero_inox", "alta_presion"],
    technicalSheet: "/fichas/ficha-tecnica-abrazadera-reparacion.pdf",
    images: [
      "/productos/fotos/abrazadera-reparacion-2-bandas.jpg",
    ],
    name: "Abrazadera de Reparación 2 Bandas",
    description: "Abrazadera de reparación de 2 bandas para mayor cobertura y ajuste en cañerías. Indicada para reparaciones donde se requiere mayor ancho de sellado.",
    nameI18n: {
      es: "Abrazadera de Reparación 2 Bandas",
      en: "Double Band Repair Clamp",
      pt: "Abraçadeira de Reparação 2 Bandas",
      zh: "双带修补抱箍",
    },
    descriptionI18n: {
      es: "Abrazadera de reparación de 2 bandas para mayor cobertura y ajuste en cañerías. Indicada para reparaciones donde se requiere mayor ancho de sellado.",
      en: "Double-band repair clamp providing wider coverage and secure fit on pipes. Suitable for repairs requiring a larger sealing width.",
      pt: "Abraçadeira de reparação de 2 bandas para maior cobertura e ajuste em tubulações. Indicada para reparos que exigem maior largura de vedação.",
      zh: "双带修补抱箍，提供更宽的覆盖和更稳固的贴合，适用于需要更大密封宽度的修补。",
    },
    features: [
      "Estructura de 2 bandas para mayor rango de cobertura",
      "Bandas en acero inoxidable AISI 304",
      "Guarnición de goma NBR apta para agua potable",
    ],
    featuresI18n: {
      es: [
        "Estructura de 2 bandas para mayor rango de cobertura",
        "Bandas en acero inoxidable AISI 304",
        "Guarnición de goma NBR apta para agua potable",
      ],
      en: [
        "Two-band structure for wider coverage range",
        "AISI 304 stainless steel bands",
        "NBR rubber gasket suitable for drinking water",
      ],
      pt: [
        "Estrutura de 2 bandas para maior faixa de cobertura",
        "Bandas em aço inoxidável AISI 304",
        "Guarnição de borracha NBR apta para água potável",
      ],
      zh: [
        "双带结构，覆盖范围更广",
        "AISI 304 不锈钢带",
        "适用于饮用水的 NBR 橡胶密封垫",
      ],
    },
    specs: [
      { label: "Tipo", value: "2 Bandas" },
      { label: "Material Banda", value: "Acero Inoxidable AISI 304" },
      { label: "Guarnición", value: "Goma NBR apta para agua potable" },
      { label: "Aplicación", value: "Reparación de fugas con mayor cobertura" },
    ],
    specsI18n: {
      es: [
        { label: "Tipo", value: "2 Bandas" },
        { label: "Material Banda", value: "Acero Inoxidable AISI 304" },
        { label: "Guarnición", value: "Goma NBR apta para agua potable" },
        { label: "Aplicación", value: "Reparación de fugas con mayor cobertura" },
      ],
      en: [
        { label: "Type", value: "2 Bands" },
        { label: "Band Material", value: "AISI 304 Stainless Steel" },
        { label: "Gasket", value: "NBR rubber suitable for drinking water" },
        { label: "Application", value: "Leak repair with wider coverage" },
      ],
      pt: [
        { label: "Tipo", value: "2 Bandas" },
        { label: "Material da Banda", value: "Aço Inoxidável AISI 304" },
        { label: "Guarnição", value: "Borracha NBR apta para água potável" },
        { label: "Aplicação", value: "Reparo de vazamentos com maior cobertura" },
      ],
      zh: [
        { label: "类型", value: "2 条带" },
        { label: "带材", value: "AISI 304 不锈钢" },
        { label: "密封垫", value: "适用于饮用水的 NBR 橡胶" },
        { label: "应用", value: "更大覆盖面的渗漏修补" },
      ],
    },
  },
  {
    id: "rep-3b",
    slug: "abrazadera-reparacion-3-bandas",
    code: "REP-3B",
    categoryId: "abrazaderas-reparacion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Según diámetro de cañería | 3 Bandas",
    diameter: "Consultar rango disponible",
    familyColor: "#0d9488",
    tags: ["homologado", "acero_inox", "alta_presion"],
    technicalSheet: "/fichas/ficha-tecnica-abrazadera-reparacion.pdf",
    images: [
      "/productos/fotos/abrazadera-reparacion-3-bandas.jpg",
    ],
    name: "Abrazadera de Reparación 3 Bandas",
    description: "Abrazadera de reparación de 3 bandas para intervenciones que requieren amplia superficie de sellado y mayor estabilidad sobre la cañería.",
    nameI18n: {
      es: "Abrazadera de Reparación 3 Bandas",
      en: "Triple Band Repair Clamp",
      pt: "Abraçadeira de Reparação 3 Bandas",
      zh: "三带修补抱箍",
    },
    descriptionI18n: {
      es: "Abrazadera de reparación de 3 bandas para intervenciones que requieren amplia superficie de sellado y mayor estabilidad sobre la cañería.",
      en: "Triple-band repair clamp for interventions requiring a wide sealing surface and greater stability on the pipe.",
      pt: "Abraçadeira de reparação de 3 bandas para intervenções que exigem ampla superfície de vedação e maior estabilidade sobre a tubulação.",
      zh: "三带修补抱箍，适用于需要大面积密封和更高管道稳定性的修补作业。",
    },
    features: [
      "Estructura de 3 bandas para amplia superficie de sellado",
      "Bandas en acero inoxidable AISI 304",
      "Guarnición de goma NBR apta para agua potable",
    ],
    featuresI18n: {
      es: [
        "Estructura de 3 bandas para amplia superficie de sellado",
        "Bandas en acero inoxidable AISI 304",
        "Guarnición de goma NBR apta para agua potable",
      ],
      en: [
        "Three-band structure for wide sealing surface",
        "AISI 304 stainless steel bands",
        "NBR rubber gasket suitable for drinking water",
      ],
      pt: [
        "Estrutura de 3 bandas para ampla superfície de vedação",
        "Bandas em aço inoxidável AISI 304",
        "Guarnição de borracha NBR apta para água potável",
      ],
      zh: [
        "三带结构，密封面积大",
        "AISI 304 不锈钢带",
        "适用于饮用水的 NBR 橡胶密封垫",
      ],
    },
    specs: [
      { label: "Tipo", value: "3 Bandas" },
      { label: "Material Banda", value: "Acero Inoxidable AISI 304" },
      { label: "Guarnición", value: "Goma NBR apta para agua potable" },
      { label: "Aplicación", value: "Reparación con amplia superficie de sellado" },
    ],
    specsI18n: {
      es: [
        { label: "Tipo", value: "3 Bandas" },
        { label: "Material Banda", value: "Acero Inoxidable AISI 304" },
        { label: "Guarnición", value: "Goma NBR apta para agua potable" },
        { label: "Aplicación", value: "Reparación con amplia superficie de sellado" },
      ],
      en: [
        { label: "Type", value: "3 Bands" },
        { label: "Band Material", value: "AISI 304 Stainless Steel" },
        { label: "Gasket", value: "NBR rubber suitable for drinking water" },
        { label: "Application", value: "Repair with wide sealing surface" },
      ],
      pt: [
        { label: "Tipo", value: "3 Bandas" },
        { label: "Material da Banda", value: "Aço Inoxidável AISI 304" },
        { label: "Guarnição", value: "Borracha NBR apta para água potável" },
        { label: "Aplicação", value: "Reparo com ampla superfície de vedação" },
      ],
      zh: [
        { label: "类型", value: "3 条带" },
        { label: "带材", value: "AISI 304 不锈钢" },
        { label: "密封垫", value: "适用于饮用水的 NBR 橡胶" },
        { label: "应用", value: "大面积密封修补" },
      ],
    },
  },
  {
    id: "rep-4b",
    slug: "abrazadera-reparacion-4-bandas",
    code: "REP-4B",
    categoryId: "abrazaderas-reparacion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Según diámetro de cañería | 4 Bandas",
    diameter: "Consultar rango disponible",
    familyColor: "#0d9488",
    tags: ["homologado", "acero_inox", "alta_presion"],
    technicalSheet: "/fichas/ficha-tecnica-abrazadera-reparacion.pdf",
    images: [
      "/productos/fotos/abrazadera-reparacion-4-bandas.jpg",
    ],
    name: "Abrazadera de Reparación 4 Bandas",
    description: "Abrazadera de reparación de 4 bandas para máxima cobertura y contención en reparaciones de mayor exigencia sobre cañerías de gran diámetro.",
    nameI18n: {
      es: "Abrazadera de Reparación 4 Bandas",
      en: "Four Band Repair Clamp",
      pt: "Abraçadeira de Reparação 4 Bandas",
      zh: "四带修补抱箍",
    },
    descriptionI18n: {
      es: "Abrazadera de reparación de 4 bandas para máxima cobertura y contención en reparaciones de mayor exigencia sobre cañerías de gran diámetro.",
      en: "Four-band repair clamp for maximum coverage and containment in demanding repairs on large-diameter pipes.",
      pt: "Abraçadeira de reparação de 4 bandas para máxima cobertura e contenção em reparos de maior exigência em tubulações de grande diâmetro.",
      zh: "四带修补抱箍，为大口径管道的高要求修补提供最大覆盖和密封能力。",
    },
    features: [
      "Estructura de 4 bandas para máxima cobertura de sellado",
      "Bandas en acero inoxidable AISI 304",
      "Guarnición de goma NBR apta para agua potable",
    ],
    featuresI18n: {
      es: [
        "Estructura de 4 bandas para máxima cobertura de sellado",
        "Bandas en acero inoxidable AISI 304",
        "Guarnición de goma NBR apta para agua potable",
      ],
      en: [
        "Four-band structure for maximum sealing coverage",
        "AISI 304 stainless steel bands",
        "NBR rubber gasket suitable for drinking water",
      ],
      pt: [
        "Estrutura de 4 bandas para máxima cobertura de vedação",
        "Bandas em aço inoxidável AISI 304",
        "Guarnição de borracha NBR apta para água potável",
      ],
      zh: [
        "四带结构，提供最大密封覆盖",
        "AISI 304 不锈钢带",
        "适用于饮用水的 NBR 橡胶密封垫",
      ],
    },
    specs: [
      { label: "Tipo", value: "4 Bandas" },
      { label: "Material Banda", value: "Acero Inoxidable AISI 304" },
      { label: "Guarnición", value: "Goma NBR apta para agua potable" },
      { label: "Aplicación", value: "Reparación de gran cobertura en cañerías" },
    ],
    specsI18n: {
      es: [
        { label: "Tipo", value: "4 Bandas" },
        { label: "Material Banda", value: "Acero Inoxidable AISI 304" },
        { label: "Guarnición", value: "Goma NBR apta para agua potable" },
        { label: "Aplicación", value: "Reparación de gran cobertura en cañerías" },
      ],
      en: [
        { label: "Type", value: "4 Bands" },
        { label: "Band Material", value: "AISI 304 Stainless Steel" },
        { label: "Gasket", value: "NBR rubber suitable for drinking water" },
        { label: "Application", value: "Large-coverage pipe repair" },
      ],
      pt: [
        { label: "Tipo", value: "4 Bandas" },
        { label: "Material da Banda", value: "Aço Inoxidável AISI 304" },
        { label: "Guarnição", value: "Borracha NBR apta para água potável" },
        { label: "Aplicação", value: "Reparo de grande cobertura em tubulações" },
      ],
      zh: [
        { label: "类型", value: "4 条带" },
        { label: "带材", value: "AISI 304 不锈钢" },
        { label: "密封垫", value: "适用于饮用水的 NBR 橡胶" },
        { label: "应用", value: "大覆盖面管道修补" },
      ],
    },
  },

  // ── 4. TIL - TOMA INTRADOMICILIARIA DE LÍNEA ────────────────────────────────
  {
    id: "til-dn110",
    slug: "til-toma-intradomiciliaria-dn110",
    code: "TIL-DN110",
    categoryId: "til",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Diámetro Nominal DN110",
    diameter: "DN110",
    familyColor: "#b45309",
    tags: ["homologado", "corte_seguridad", "paso_total"],
    technicalSheet: "/fichas/ficha-tecnica-ramal-t-de-limpieza-til-dn110.pdf",
    images: ["/productos/catalogo/3-til/3-til.jpeg"],
    name: "TIL - Toma Intradomiciliaria de Línea DN110",
    description: "Toma Intradomiciliaria de Línea homologada DN110 con llave de corte esférica incorporada de paso total para redes de distribución.",
    nameI18n: {
      es: "TIL - Toma Intradomiciliaria de Línea DN110",
      en: "TIL - In-Line Service Connection DN110",
      pt: "TIL - Tomada Intradomiciliária de Linha DN110",
      zh: "TIL 户内入户干线接头 DN110",
    },
    descriptionI18n: {
      es: "Toma Intradomiciliaria de Línea homologada DN110 con llave de corte esférica incorporada de paso total para redes de distribución.",
      en: "Approved DN110 in-line connection featuring a built-in full-bore ball shut-off valve for distribution networks.",
      pt: "Tomada de linha homologada DN110 com válvula de esfera de passagem plena incorporada para redes de distribuição.",
      zh: "DN110 官方认证入户管件，内置高密封全通径球阀，便于快捷启闭与切断水流。",
    },
    features: [
      "Homologado por las principales empresas prestatarias",
      "Llave de corte esférica de paso total en polímero técnico",
      "Cuerpo de alta tenacidad con excelente comportamiento mecánico",
    ],

    featuresI18n: {
      es: [
        "Homologado por las principales empresas prestatarias",
        "Llave de corte esférica de paso total en polímero técnico",
        "Cuerpo de alta tenacidad con excelente comportamiento mecánico",
      ],
      en: [
        "Approved by major utility companies",
        "Full-bore ball shut-off valve in technical polymer",
        "High-toughness body with excellent mechanical performance",
      ],
      pt: [
        "Homologado pelas principais empresas concessionárias",
        "Válvula de fechamento esférica de passagem total em polímero técnico",
        "Corpo de alta tenacidade com excelente desempenho mecânico",
      ],
      zh: [
        "获得主要公用事业公司认证",
        "工程塑料全通径球形截止阀",
        "高韧性主体，机械性能优异",
      ],
    },
    specs: [
      { label: "Válvula", value: "Paso Total Esférica Integrada" },
      { label: "Material", value: "Polipropileno Copolímero Virgen" },
      { label: "Presión de Servicio", value: "PN 16 bar" },
    ],

    specsI18n: {
      es: [
        { label: "Válvula", value: "Paso Total Esférica Integrada" },
        { label: "Material", value: "Polipropileno Copolímero Virgen" },
        { label: "Presión de Servicio", value: "PN 16 bar" },
      ],
      en: [
        { label: "Valve", value: "Integrated Full-Bore Ball Valve" },
        { label: "Material", value: "Virgin Copolymer Polypropylene" },
        { label: "Service Pressure", value: "PN 16 bar" },
      ],
      pt: [
        { label: "Válvula", value: "Esférica Integrada de Passagem Total" },
        { label: "Material", value: "Polipropileno Copolímero Virgem" },
        { label: "Pressão de Serviço", value: "PN 16 bar" },
      ],
      zh: [
        { label: "阀门", value: "一体式全通径球阀" },
        { label: "材料", value: "原生共聚聚丙烯" },
        { label: "使用压力", value: "PN 16 bar" },
      ],
    },
  },

  // ── 5. CINCHAS DE ACERO INOXIDABLE ─────────────────────────────────────────
  {
    id: "cin-dn100",
    slug: "cincha-acero-inoxidable-dn100",
    code: "CIN-DN100",
    categoryId: "cinchas",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Medida nominal DN100 (ajustable)",
    diameter: "DN100",
    familyColor: "#3b82f6",
    tags: ["homologado", "acero_inox"],
    technicalSheet: "/fichas/ficha-tecnica-cincha-para-collar-toma-en-carga.pdf",
    images: [
      "/productos/catalogo/15_-_cinchas/1-_dn_100_1.jpg",
      "/productos/catalogo/15_-_cinchas/2-_todas_1.jpg",
    ],
    name: "Cincha de Sujeción de Acero Inoxidable DN100",
    description: "Cincha de sujeción y ajuste de alta tenacidad fabricada íntegramente en acero inoxidable AISI 304 para redes de agua y cloaca.",
    nameI18n: {
      es: "Cincha de Sujeción de Acero Inoxidable DN100",
      en: "Stainless Steel Fastening Strap DN100",
      pt: "Cinta de Fixação de Aço Inox DN100",
      zh: "不锈钢管道紧固绑带 DN100",
    },
    descriptionI18n: {
      es: "Cincha de sujeción y ajuste de alta tenacidad fabricada íntegramente en acero inoxidable AISI 304 para redes de agua y cloaca.",
      en: "High-tenacity fastening and securing strap made entirely from AISI 304 stainless steel for water and sewage pipes.",
      pt: "Cinta de travamento e ajuste de alta tenacidade em aço inox AISI 304 para redes de saneamento.",
      zh: "采用全 AISI 304 不锈钢制造的高张力管道抱紧加固钢带，耐酸碱防锈蚀。",
    },
    features: [
      "Banda y herrajes en Acero Inoxidable AISI 304 de alta resistencia",
      "Mecanismo de tracción sin deformación ni aflojamiento",
      "Inmune a la corrosión en suelos agresivos y húmedos",
    ],

    featuresI18n: {
      es: [
        "Banda y herrajes en Acero Inoxidable AISI 304 de alta resistencia",
        "Mecanismo de tracción sin deformación ni aflojamiento",
        "Inmune a la corrosión en suelos agresivos y húmedos",
      ],
      en: [
        "Band and fittings in high-strength AISI 304 stainless steel",
        "Tightening mechanism with no deformation or loosening",
        "Immune to corrosion in aggressive and wet soils",
      ],
      pt: [
        "Banda e ferragens em Aço Inoxidável AISI 304 de alta resistência",
        "Mecanismo de tração sem deformação nem afrouxamento",
        "Imune à corrosão em solos agressivos e úmidos",
      ],
      zh: [
        "高强度 AISI 304 不锈钢带及配件",
        "紧固机构不变形、不松动",
        "在腐蚀性及潮湿土壤中不生锈",
      ],
    },
    specs: [
      { label: "Diámetro", value: "DN100 (rango adaptable)" },
      { label: "Material", value: "Acero Inoxidable AISI 304" },
      { label: "Norma", value: "IRAM / ISO 9001" },
    ],

    specsI18n: {
      es: [
        { label: "Diámetro", value: "DN100 (rango adaptable)" },
        { label: "Material", value: "Acero Inoxidable AISI 304" },
        { label: "Norma", value: "IRAM / ISO 9001" },
      ],
      en: [
        { label: "Diameter", value: "DN100 (adaptable range)" },
        { label: "Material", value: "AISI 304 Stainless Steel" },
        { label: "Standard", value: "IRAM / ISO 9001" },
      ],
      pt: [
        { label: "Diâmetro", value: "DN100 (faixa adaptável)" },
        { label: "Material", value: "Aço Inox AISI 304" },
        { label: "Norma", value: "IRAM / ISO 9001" },
      ],
      zh: [
        { label: "直径", value: "DN100（可调范围）" },
        { label: "材料", value: "AISI 304 不锈钢" },
        { label: "标准", value: "IRAM / ISO 9001" },
      ],
    },
  },

  // ── 6. CEPOS DE CORTE Y SEGURIDAD ──────────────────────────────────────────
  {
    id: "cep-corte-antivandalico",
    slug: "cepo-corte-antivandalico",
    code: "CEP-CRT",
    categoryId: "cepos",
    homologado: true,
    isNew: true,
    inStock: true,
    sizeInfo: "Medidas estándar para medidores DN15 - DN25",
    diameter: "DN15 a DN25",
    familyColor: "#dc2626",
    tags: ["homologado", "antivandalico", "corte_seguridad"],
    technicalSheet: "/fichas/ficha-tecnica-cepos-para-corte-y-restriccion-de-servicio.pdf",
    images: [
      "/productos/catalogo/23_cepos/23_cepos_1.jpg",
      "/productos/catalogo/23_cepos/23_cepos_2.jpg",
      "/productos/catalogo/23_cepos/23_cepos_3.jpg",
      "/productos/catalogo/23_cepos/23_cepos_4.jpg",
    ],
    name: "Cepo de Corte y Restricción Antivandálico",
    description: "Dispositivo de seguridad homologado para suspensión y restricción de servicio en medidores de agua domiciliarios. Cerradura especial con llave de seguridad.",
    nameI18n: {
      es: "Cepo de Corte y Restricción Antivandálico",
      en: "Anti-Vandal Security Shut-Off Clamp",
      pt: "Cepo de Corte e Restrição Antivandálico",
      zh: "防破坏安全切断闭锁夹",
    },
    descriptionI18n: {
      es: "Dispositivo de seguridad homologado para suspensión y restricción de servicio en medidores de agua domiciliarios. Cerradura especial con llave de seguridad.",
      en: "Approved tamper-evident security clamp for service shut-off and restriction on residential meters. Special key locking.",
      pt: "Dispositivo homologado para interrupção e restrição de fornecimento em hidrômetros residenciais com chave de segurança.",
      zh: "官方认证防盗切断与限水闭锁夹具，采用专用钥匙开启，杜绝非法私拉与违章用水。",
    },
    features: [
      "Homologado por los principales entes de agua y saneamiento",
      "Cuerpo indeformable resistente al impacto y a herramientas de forzado",
      "Cerradura codificada de alta seguridad",
    ],

    featuresI18n: {
      es: [
        "Homologado por los principales entes de agua y saneamiento",
        "Cuerpo indeformable resistente al impacto y a herramientas de forzado",
        "Cerradura codificada de alta seguridad",
      ],
      en: [
        "Approved by leading water and sanitation authorities",
        "Deformation-resistant body against impact and prying tools",
        "High-security coded lock",
      ],
      pt: [
        "Homologado pelos principais órgãos de água e saneamento",
        "Corpo indeformável resistente a impacto e ferramentas de arrombamento",
        "Fechadura codificada de alta segurança",
      ],
      zh: [
        "获得主要供水与排污机构认证",
        "抗变形主体，抵御冲击及撬压工具",
        "高安全性编码锁",
      ],
    },
    specs: [
      { label: "Aplicación", value: "Corte / Restricción de Medidor" },
      { label: "Diámetros", value: "DN15, DN20, DN25" },
      { label: "Material", value: "Tecnopolímero de Alto Impacto" },
    ],

    specsI18n: {
      es: [
        { label: "Aplicación", value: "Corte / Restricción de Medidor" },
        { label: "Diámetros", value: "DN15, DN20, DN25" },
        { label: "Material", value: "Tecnopolímero de Alto Impacto" },
      ],
      en: [
        { label: "Application", value: "Meter Shut-off / Restriction" },
        { label: "Diameters", value: "DN15, DN20, DN25" },
        { label: "Material", value: "High-Impact Technical Polymer" },
      ],
      pt: [
        { label: "Aplicação", value: "Corte / Restrição de Hidrômetro" },
        { label: "Diâmetros", value: "DN15, DN20, DN25" },
        { label: "Material", value: "Tecnopolímero de Alto Impacto" },
      ],
      zh: [
        { label: "应用", value: "水表切断/限流" },
        { label: "直径", value: "DN15, DN20, DN25" },
        { label: "材料", value: "高冲击工程塑料" },
      ],
    },
  },

  // ── 7. COLLAR TOMA EN CARGA ────────────────────────────────────────────────
  {
    id: "ctc-toma-en-carga",
    slug: "collar-toma-en-carga",
    code: "CTC-TEC",
    categoryId: "collar-toma-carga",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Diámetros de cañería: 50mm a 200mm",
    diameter: "50mm a 200mm",
    familyColor: "#0369a1",
    tags: ["homologado", "alta_presion"],
    technicalSheet: "/fichas/ficha-tecnica-collar-toma-en-carga-plastico.pdf",
    images: [
      "/productos/catalogo/24_collar_toma_en_carga/24_collar_toma_en_carga_1.jpg",
      "/productos/catalogo/24_collar_toma_en_carga/24_collar_toma_en_carga_2.jpeg",
      "/productos/catalogo/24_collar_toma_en_carga/24_collar_toma_en_carga_3.jpeg",
    ],
    name: "Collar Toma en Carga Bajo Presión",
    description: "Collarín para perforación y toma en carga sobre cañerías en servicio activo sin interrupción del flujo de agua.",
    nameI18n: {
      es: "Collar Toma en Carga Bajo Presión",
      en: "Live Under-Pressure Tapping Saddle",
      pt: "Colar de Tomada em Carga Sob Pressão",
      zh: "管道带压不停水开孔接头套管",
    },
    descriptionI18n: {
      es: "Collarín para perforación y toma en carga sobre cañerías en servicio activo sin interrupción del flujo de agua.",
      en: "Hot tapping saddle engineered for drilling pressurized live water mains without service shutdown.",
      pt: "Colar para perfuração e derivação sob pressão em tubulações em operação contínua sem corte de água.",
      zh: "专为市政主管网不停水带水钻孔开孔作业打造的特种高密封分支鞍座。",
    },
    features: [
      "Apto para máquinas perforadoras de toma en carga estándar",
      "Sellado perimetral reforzado para presiones de hasta 16 bar",
      "Facilidad de montaje con bulonería de alta resistencia",
    ],

    featuresI18n: {
      es: [
        "Apto para máquinas perforadoras de toma en carga estándar",
        "Sellado perimetral reforzado para presiones de hasta 16 bar",
        "Facilidad de montaje con bulonería de alta resistencia",
      ],
      en: [
        "Compatible with standard hot-tapping machines",
        "Reinforced perimeter seal for pressures up to 16 bar",
        "Easy assembly with high-strength bolts",
      ],
      pt: [
        "Adequado para máquinas de perfuração em carga padrão",
        "Vedação perimetral reforçada para pressões de até 16 bar",
        "Fácil montagem com parafusos de alta resistência",
      ],
      zh: [
        "兼容标准带压开孔设备",
        "加强型周边密封，耐压最高 16 bar",
        "采用高强度紧固件，安装便捷",
      ],
    },
    specs: [
      { label: "Presión Máxima", value: "PN 16 bar" },
      { label: "Material", value: "PP Copolímero + Inserto Sanitario" },
    ],

    specsI18n: {
      es: [
        { label: "Presión Máxima", value: "PN 16 bar" },
        { label: "Material", value: "PP Copolímero + Inserto Sanitario" },
      ],
      en: [
        { label: "Diameters", value: "50mm to 200mm" },
        { label: "Maximum Pressure", value: "PN 16 bar" },
        { label: "Material", value: "PP Copolymer + Sanitary Insert" },
      ],
      pt: [
        { label: "Pressão Máxima", value: "PN 16 bar" },
        { label: "Material", value: "PP Copolímero + Inserto Sanitário" },
      ],
      zh: [
        { label: "直径", value: "50mm 至 200mm" },
        { label: "最大压力", value: "PN 16 bar" },
        { label: "材料", value: "PP 共聚物 + 卫生级嵌件" },
      ],
    },
  },

  // ── 8. JUNTAS DE REPARACIÓN ────────────────────────────────────────────────
  {
    id: "jnt-reparacion-amplio-rango",
    slug: "junta-reparacion-amplio-rango",
    code: "JNT-AR",
    categoryId: "juntas-reparacion",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Tolerancia de amplio rango multi-material",
    diameter: "63mm a 250mm",
    familyColor: "#334155",
    tags: ["homologado", "estandar"],
    images: ["/productos/catalogo/25_junta_de_reparacion/25_junta_de_reparacion.jpeg"],
    name: "Junta de Reparación de Amplio Rango",
    description: "Junta de transición y reparación para unión rápida de tuberías de diferentes diámetros y materiales en redes hidráulicas.",
    nameI18n: {
      es: "Junta de Reparación de Amplio Rango",
      en: "Wide-Range Universal Repair Coupling",
      pt: "Junta de Reparação de Amplo Alcance",
      zh: "大公差通用型管道快速修补接头",
    },
    descriptionI18n: {
      es: "Junta de transición y reparación para unión rápida de tuberías de diferentes diámetros y materiales en redes hidráulicas.",
      en: "Universal transition and repair coupling for joining pipes of varying outer diameters and materials.",
      pt: "Junta de transição e reparo rápido para união de tubulações com diferentes diâmetros externos e materiais.",
      zh: "通用过渡连接件，能可靠衔接外径存在公差偏差的不同材质管道并快速止漏。",
    },
    features: [
      "Amplio rango de tolerancia para absorber variaciones dimensionales",
      "Junta de goma EPDM de compresión progresiva",
      "Instalación ágil en zanja con herramientas estándar",
    ],

    featuresI18n: {
      es: [
        "Amplio rango de tolerancia para absorber variaciones dimensionales",
        "Junta de goma EPDM de compresión progresiva",
        "Instalación ágil en zanja con herramientas estándar",
      ],
      en: [
        "Wide tolerance range to absorb dimensional variations",
        "Progressive-compression EPDM rubber gasket",
        "Quick trench installation with standard tools",
      ],
      pt: [
        "Ampla faixa de tolerância para absorver variações dimensionais",
        "Junta de borracha EPDM de compressão progressiva",
        "Instalação ágil em vala com ferramentas padrão",
      ],
      zh: [
        "公差范围大，可吸收尺寸变化",
        "渐进压缩 EPDM 橡胶密封垫",
        "使用标准工具即可快速沟槽安装",
      ],
    },
    specs: [
      { label: "Presión", value: "PN 16 bar" },
      { label: "Junta", value: "EPDM / NBR Sanitario" },
    ],

    specsI18n: {
      es: [
        { label: "Presión", value: "PN 16 bar" },
        { label: "Junta", value: "EPDM / NBR Sanitario" },
      ],
      en: [
        { label: "Diameters", value: "63mm to 250mm" },
        { label: "Pressure", value: "PN 16 bar" },
        { label: "Gasket", value: "Sanitary EPDM / NBR" },
      ],
      pt: [
        { label: "Pressão", value: "PN 16 bar" },
        { label: "Junta", value: "EPDM / NBR Sanitário" },
      ],
      zh: [
        { label: "直径", value: "63mm 至 250mm" },
        { label: "压力", value: "PN 16 bar" },
        { label: "垫片", value: "卫生级 EPDM / NBR" },
      ],
    },
  },

  // ── 9. COLLAR DE TOMA DE AGUA ──────────────────────────────────────────────
  {
    id: "cta-collar-toma-agua",
    slug: "collar-toma-de-agua",
    code: "CTA-STD",
    categoryId: "collar-toma-agua",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Diámetros 50mm a 160mm",
    diameter: "50mm a 160mm",
    familyColor: "#0891b2",
    tags: ["homologado", "agua_potable"],
    images: [
      "/productos/catalogo/6-collar_de_toma_de_agua/6-collar_de_toma_de_agua.jpg",
      "/productos/catalogo/6-collar_de_toma_de_agua/6-collar_de_toma_de_agua_b.jpeg",
      "/productos/catalogo/6-collar_de_toma_de_agua/6-collar_de_toma_de_agua_c.jpeg",
    ],
    name: "Collarín de Toma de Agua Potable",
    description: "Collarín para conexión de acometidas domiciliarias de agua potable con asiento anatómico sobre el caño principal.",
    nameI18n: {
      es: "Collarín de Toma de Agua Potable",
      en: "Potable Water Service Tapping Collar",
      pt: "Colarinho para Tomada de Água Potável",
      zh: "饮用水入户支管取水抱箍",
    },
    descriptionI18n: {
      es: "Collarín para conexión de acometidas domiciliarias de agua potable con asiento anatómico sobre el caño principal.",
      en: "Service tapping collar with contoured seat for residential water meter feedlines.",
      pt: "Colar de derivação com assentamento anatômico para ramais prediais de água tratada.",
      zh: "具有符合管弧度人体工学校正弧面的饮用水专用接水鞍形抱箍。",
    },
    features: [
      "Diseño ergonómico para calce perfecto sobre PVC y PEAD",
      "Alta resistencia a la presión estática y dinámica",
    ],

    featuresI18n: {
      es: [
        "Diseño ergonómico para calce perfecto sobre PVC y PEAD",
        "Alta resistencia a la presión estática y dinámica",
      ],
      en: [
        "Ergonomic design for a perfect fit on PVC and PE pipe",
        "High resistance to static and dynamic pressure",
      ],
      pt: [
        "Design ergonômico para encaixe perfeito em PVC e PEAD",
        "Alta resistência à pressão estática e dinâmica",
      ],
      zh: [
        "人体工学设计，与 PVC 和 PE 管完美贴合",
        "耐静态及动态高压",
      ],
    },
    specs: [
      { label: "Salida", value: "Rosca BSP 1/2\" y 3/4\"" },
      { label: "Material", value: "Polipropileno Técnico" },
    ],

    specsI18n: {
      es: [
        { label: "Salida", value: "Rosca BSP 1/2\" y 3/4\"" },
        { label: "Material", value: "Polipropileno Técnico" },
      ],
      en: [
        { label: "Pipe Diameters", value: "50mm to 160mm" },
        { label: "Outlet", value: "BSP thread 1/2\" and 3/4\"" },
        { label: "Material", value: "Technical Polypropylene" },
      ],
      pt: [
        { label: "Saída", value: "Rosca BSP 1/2\" e 3/4\"" },
        { label: "Material", value: "Polipropileno Técnico" },
      ],
      zh: [
        { label: "管径", value: "50mm 至 160mm" },
        { label: "出口", value: "BSP 螺纹 1/2\" 和 3/4\"" },
        { label: "材料", value: "工程聚丙烯" },
      ],
    },
  },

  // ── 10. EMPALMES DE GOMA CLOACAL ───────────────────────────────────────────
  {
    id: "egc-empalme-cloacal",
    slug: "empalme-de-goma-cloacal",
    code: "EGC-110",
    categoryId: "empalmes-goma-cloacal",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Para cañería cloacal DN110 y DN160",
    diameter: "DN110 - DN160",
    familyColor: "#78716c",
    tags: ["homologado", "cloacal"],
    technicalSheet: "/fichas/ficha-tecnica-empalme-de-goma-cloacal.pdf",
    images: [
      "/productos/catalogo/7-emplame_de_goma_cloacal/7-emplame_de_goma_cloacal.jpeg",
      "/productos/catalogo/7-emplame_de_goma_cloacal/7-emplame_de_goma_cloacal_calle.jpg",
      "/productos/catalogo/7-emplame_de_goma_cloacal/7-emplame_de_goma_cloacal_detalle.jpeg",
      "/productos/catalogo/7-emplame_de_goma_cloacal/7-emplame_de_goma_cloacal_reverso.jpeg",
    ],
    name: "Empalme Flexible de Goma Cloacal",
    description: "Empalme elastomérico reforzado para interconexión flexible de cañerías en redes cloacales y desagües pluviales.",
    nameI18n: {
      es: "Empalme Flexible de Goma Cloacal",
      en: "Flexible Rubber Sewer Joint",
      pt: "Emenda Flexível de Borracha para Esgoto",
      zh: "柔性橡胶排污接口套套件",
    },
    descriptionI18n: {
      es: "Empalme elastomérico reforzado para interconexión flexible de cañerías en redes cloacales y desagües pluviales.",
      en: "Reinforced elastomeric coupling for flexible jointing of gravity sewer and stormwater drainage pipes.",
      pt: "Emenda elastomérica reforçada para interligação flexível de tubulações em redes de esgotamento sanitário.",
      zh: "抗撕裂耐腐蚀柔性橡胶连接管件，专用于排污与雨水管道防沉降位移连接。",
    },
    features: [
      "Excelente resistencia química a efluentes domésticos e industriales",
      "Absorbe asentamientos diferenciales del terreno sin fisurar",
      "Abrazaderas de acero inoxidable para sujeción perimetral",
    ],

    featuresI18n: {
      es: [
        "Excelente resistencia química a efluentes domésticos e industriales",
        "Absorbe asentamientos diferenciales del terreno sin fisurar",
        "Abrazaderas de acero inoxidable para sujeción perimetral",
      ],
      en: [
        "Excellent chemical resistance to domestic and industrial wastewater",
        "Absorbs differential ground settlement without cracking",
        "Stainless steel clamps for perimeter fastening",
      ],
      pt: [
        "Excelente resistência química a efluentes domésticos e industriais",
        "Absorve assentamentos diferenciais do solo sem rachaduras",
        "Braçadeiras de aço inoxidável para fixação perimetral",
      ],
      zh: [
        "耐生活及工业污水化学腐蚀",
        "可吸收地基不均匀沉降而不开裂",
        "不锈钢卡箍，周边牢固夹紧",
      ],
    },
    specs: [
      { label: "Material", value: "Caucho Sintético NBR/EPDM" },
      { label: "Abrazaderas", value: "Acero Inoxidable AISI 304" },
    ],

    specsI18n: {
      es: [
        { label: "Material", value: "Caucho Sintético NBR/EPDM" },
        { label: "Abrazaderas", value: "Acero Inoxidable AISI 304" },
      ],
      en: [
        { label: "Material", value: "Synthetic NBR/EPDM Rubber" },
        { label: "Clamps", value: "AISI 304 Stainless Steel" },
      ],
      pt: [
        { label: "Material", value: "Borracha Sintética NBR/EPDM" },
        { label: "Braçadeiras", value: "Aço Inox AISI 304" },
      ],
      zh: [
        { label: "材料", value: "NBR/EPDM 合成橡胶" },
        { label: "卡箍", value: "AISI 304 不锈钢" },
      ],
    },
  },

  // ── 11. EMPALMES DE GOMA HIDRÁULICOS ───────────────────────────────────────
  {
    id: "epg-dn100",
    slug: "empalme-goma-hidraulico-dn100",
    code: "EPG-100",
    categoryId: "empalmes-goma",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Diámetro Nominal DN100",
    diameter: "DN100",
    familyColor: "#0f766e",
    tags: ["homologado", "estandar"],
    images: [
      "/productos/catalogo/20-_empalmes_de_goma/1-_100.jpg",
      "/productos/catalogo/20-_empalmes_de_goma/2-100x.jpg",
    ],
    name: "Empalme de Goma Hidráulico DN100",
    description: "Manguito elastomérico reforzado para acople y absorción de vibraciones en cañerías presurizadas DN100.",
    nameI18n: {
      es: "Empalme de Goma Hidráulico DN100",
      en: "Hydraulic Rubber Expansion Joint DN100",
      pt: "Emenda de Borracha Hidráulica DN100",
      zh: "液压橡胶柔性减震接头 DN100",
    },
    descriptionI18n: {
      es: "Manguito elastomérico reforzado para acople y absorción de vibraciones en cañerías presurizadas DN100.",
      en: "Reinforced elastomeric sleeve for jointing and vibration damping on DN100 pressurized pipelines.",
      pt: "Luva elastomérica reforçada para acoplamento e amortecimento de vibrações em tubulações DN100.",
      zh: "DN100 承压管道抗震接头，吸收机械泵送振动与轻微轴向伸缩位移。",
    },
    features: [
      "Absorbe golpes de ariete y vibraciones mecánicas de bombas",
      "Apto para agua tratada y fluidos industriales neutros",
    ],

    featuresI18n: {
      es: [
        "Absorbe golpes de ariete y vibraciones mecánicas de bombas",
        "Apto para agua tratada y fluidos industriales neutros",
      ],
      en: [
        "Absorbs water hammer and pump vibrations",
        "Suitable for treated water and neutral industrial fluids",
      ],
      pt: [
        "Absorve golpes de aríete e vibrações mecânicas de bombas",
        "Adequado para água tratada e fluidos industriais neutros",
      ],
      zh: [
        "吸收水锤冲击及泵体机械振动",
        "适用于处理水及中性工业流体",
      ],
    },
    specs: [
      { label: "Presión de Trabajo", value: "10 bar" },
      { label: "Material", value: "Caucho de Alta Resistencia" },
    ],

    specsI18n: {
      es: [
        { label: "Presión de Trabajo", value: "10 bar" },
        { label: "Material", value: "Caucho de Alta Resistencia" },
      ],
      en: [
        { label: "Working Pressure", value: "10 bar" },
        { label: "Material", value: "High-Strength Rubber" },
      ],
      pt: [
        { label: "Pressão de Trabalho", value: "10 bar" },
        { label: "Material", value: "Borracha de Alta Resistência" },
      ],
      zh: [
        { label: "工作压力", value: "10 bar" },
        { label: "材料", value: "高强度橡胶" },
      ],
    },
  },

  // ── 12. LLAVES ESFÉRICAS DE POLÍMERO ───────────────────────────────────────
  {
    id: "llv-dn15-hh",
    slug: "llave-esferica-dn15-hh",
    code: "LLV-15HH",
    categoryId: "llaves",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "DN15 - Rosca Hembra/Hembra 3/4\"",
    diameter: "DN15",
    familyColor: "#15803d",
    tags: ["homologado", "paso_total", "corte_seguridad"],
    images: [
      "/productos/catalogo/8-llaves/1-dn_15_hembra_hebra.jpeg",
    ],
    name: "Llave Esférica DN15 Hembra-Hembra",
    description: "Válvula de corte esférica en tecnopolímero de paso total con conexiones roscadas hembra de 3/4\" para instalaciones de agua.",
    nameI18n: {
      es: "Llave Esférica DN15 Hembra-Hembra",
      en: "Polymer Ball Valve DN15 Female-Female",
      pt: "Válvula Esférica DN15 Fêmea-Fêmea",
      zh: "双内螺纹工程塑料球阀 DN15",
    },
    descriptionI18n: {
      es: "Válvula de corte esférica en tecnopolímero de paso total con conexiones roscadas hembra de 3/4\" para instalaciones de agua.",
      en: "Full-bore technical polymer ball valve with 3/4\" female threaded ends for water distribution installations.",
      pt: "Válvula de bloqueio esférica em polímero de passagem plena com rosca fêmea de 3/4\" para redes de água.",
      zh: "3/4 英寸双内螺纹高强度工程塑料全通径球阀，用于自来水供水管路切断。",
    },
    features: [
      "Cuerpo en polipropileno copolímero de alta resistencia",
      "Esfera rectificada con asiento en PTFE para cierre 100% estanco",
      "Manija ergonómica de 1/4 de vuelta",
    ],

    featuresI18n: {
      es: [
        "Cuerpo en polipropileno copolímero de alta resistencia",
        "Esfera rectificada con asiento en PTFE para cierre 100% estanco",
        "Manija ergonómica de 1/4 de vuelta",
      ],
      en: [
        "Body made of high-strength copolymer polypropylene",
        "Ground ball with PTFE seat for 100% tight shut-off",
        "Ergonomic quarter-turn handle",
      ],
      pt: [
        "Corpo em polipropileno copolímero de alta resistência",
        "Esfera retificada com sede em PTFE para fechamento 100% estanque",
        "Manípulo ergonômico de 1/4 de volta",
      ],
      zh: [
        "高强度共聚聚丙烯主体",
        "精磨球体配 PTFE 阀座，100% 密封关闭",
        "人体工学 1/4 转手柄",
      ],
    },
    specs: [
      { label: "Diámetro", value: "DN15 (3/4\" BSP)" },
      { label: "Tipo", value: "Paso Total 1/4 de Vuelta" },
      { label: "Presión Nominal", value: "PN 16 bar" },
    ],

    specsI18n: {
      es: [
        { label: "Diámetro", value: "DN15 (3/4\" BSP)" },
        { label: "Tipo", value: "Paso Total 1/4 de Vuelta" },
        { label: "Presión Nominal", value: "PN 16 bar" },
      ],
      en: [
        { label: "Diameter", value: "DN15 (3/4\" BSP)" },
        { label: "Type", value: "Full-Bore Quarter Turn" },
        { label: "Nominal Pressure", value: "PN 16 bar" },
      ],
      pt: [
        { label: "Diâmetro", value: "DN15 (3/4\" BSP)" },
        { label: "Tipo", value: "Passagem Total 1/4 de Volta" },
        { label: "Pressão Nominal", value: "PN 16 bar" },
      ],
      zh: [
        { label: "直径", value: "DN15 (3/4\" BSP)" },
        { label: "类型", value: "全通径 1/4 转" },
        { label: "公称压力", value: "PN 16 bar" },
      ],
    },
  },
  {
    id: "llv-dn15-pead",
    slug: "llave-esferica-dn15-pead",
    code: "LLV-15PEAD",
    categoryId: "llaves",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "DN15 - Salida PEAD 25 x TL 3/4\"",
    diameter: "DN15",
    familyColor: "#15803d",
    tags: ["homologado", "paso_total"],
    images: ["/productos/catalogo/8-llaves/4-_dn_15_pead_25_tl_3-4.jpeg"],
    name: "Llave Esférica DN15 para PEAD 25",
    description: "Válvula esférica de paso total con acople de compresión para caño de polietileno PEAD de 25 mm y salida tuerca loca de 3/4\".",
    nameI18n: {
      es: "Llave Esférica DN15 para PEAD 25",
      en: "Polymer Ball Valve for HDPE 25",
      pt: "Válvula Esférica DN15 para PEAD 25",
      zh: "PEAD 25 管专用快接塑料球阀 DN15",
    },
    descriptionI18n: {
      es: "Válvula esférica de paso total con acople de compresión para caño de polietileno PEAD de 25 mm y salida tuerca loca de 3/4\".",
      en: "Full-bore ball valve featuring a 25 mm HDPE compression joint and a 3/4\" swivel nut outlet.",
      pt: "Válvula esférica de passagem plena com junta de compressão para tubo PEAD 25 mm e porca louca 3/4\".",
      zh: "一端带 25mm PEAD 机械压紧接头，另一端带 3/4 寸活接螺母，专为水表前端安装优化。",
    },
    features: [
      "Conexión directa a caño de polietileno sin piezas intermedias",
      "Tuerca loca para montaje y desacople rápido del medidor",
    ],

    featuresI18n: {
      es: [
        "Conexión directa a caño de polietileno sin piezas intermedias",
        "Tuerca loca para montaje y desacople rápido del medidor",
      ],
      en: [
        "Direct connection to polyethylene pipe with no intermediate parts",
        "Loose nut for quick meter installation and removal",
      ],
      pt: [
        "Conexão direta a tubo de polietileno sem peças intermediárias",
        "Porca solta para montagem e desacoplamento rápido do hidrômetro",
      ],
      zh: [
        "直接连接聚乙烯管，无需中间零件",
        "活动螺母，水表安装拆卸快捷",
      ],
    },
    specs: [
      { label: "Entrada", value: "Acople rápido PEAD 25 mm" },
      { label: "Salida", value: "Tuerca Loca 3/4\" BSP" },
      { label: "Presión", value: "PN 16 bar" },
    ],

    specsI18n: {
      es: [
        { label: "Entrada", value: "Acople rápido PEAD 25 mm" },
        { label: "Salida", value: "Tuerca Loca 3/4\" BSP" },
        { label: "Presión", value: "PN 16 bar" },
      ],
      en: [
        { label: "Inlet", value: "Quick connection PE 25 mm" },
        { label: "Outlet", value: "Loose Nut 3/4\" BSP" },
        { label: "Pressure", value: "PN 16 bar" },
      ],
      pt: [
        { label: "Entrada", value: "Acople rápido PEAD 25 mm" },
        { label: "Saída", value: "Porca Solta 3/4\" BSP" },
        { label: "Pressão", value: "PN 16 bar" },
      ],
      zh: [
        { label: "入口", value: "PE 25 mm 快速接头" },
        { label: "出口", value: "活动螺母 3/4\" BSP" },
        { label: "压力", value: "PN 16 bar" },
      ],
    },
  },

  // ── 13. LLAVES DE BRONCE SANITARIO ─────────────────────────────────────────
  {
    id: "llb-macho-tl",
    slug: "llave-bronce-macho-tuerca-loca",
    code: "LLB-MTL",
    categoryId: "llaves-bronce",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Entrada Macho 3/4\" x Salida Tuerca Loca 3/4\"",
    diameter: "DN15 - DN20",
    familyColor: "#ca8a04",
    tags: ["homologado", "corte_seguridad"],
    images: [
      "/productos/catalogo/9-llaves_de_bronce/01-_macho_tl.jpeg",
      "/productos/catalogo/9-llaves_de_bronce/ia_02-_politileno_tl.jpeg",
    ],
    name: "Llave de Bronce Sanitario Macho x TL",
    description: "Llave de paso forjada en bronce sanitario para conexión de medidores de agua. Roscado macho a tuerca loca.",
    nameI18n: {
      es: "Llave de Bronce Sanitario Macho x TL",
      en: "Sanitary Brass Stop Valve Male x Swivel Nut",
      pt: "Válvula de Bronze Sanitário Macho x Porca Louca",
      zh: "卫生级黄铜外螺纹x活接水表阀",
    },
    descriptionI18n: {
      es: "Llave de paso forjada en bronce sanitario para conexión de medidores de agua. Roscado macho a tuerca loca.",
      en: "Forged sanitary brass stop valve for water meter connection. Male thread to swivel nut.",
      pt: "Válvula de retenção e bloqueio forjada em latão/bronze para montagem de hidrômetros.",
      zh: "锻造卫生级黄铜水表专用截止阀，外螺纹连接进水，活接螺母连接水表。",
    },
    features: [
      "Bronce sanitario resistente a la descincificación",
      "Asiento rectificado para maniobra suave y hermética",
      "Homologada para pliegos de obras públicas",
    ],

    featuresI18n: {
      es: [
        "Bronce sanitario resistente a la descincificación",
        "Asiento rectificado para maniobra suave y hermética",
        "Homologada para pliegos de obras públicas",
      ],
      en: [
        "Sanitary brass resistant to dezincification",
        "Ground seat for smooth, tight operation",
        "Approved for public works tender specifications",
      ],
      pt: [
        "Latão sanitário resistente à dezincificação",
        "Sede retificada para manobra suave e estanque",
        "Homologada para editais de obras públicas",
      ],
      zh: [
        "卫生级黄铜，抗脱锌腐蚀",
        "精磨阀座，操作顺滑密封",
        "获认证，符合公共工程招标要求",
      ],
    },
    specs: [
      { label: "Material", value: "Bronce Forjado Sanitario" },
      { label: "Roscas", value: "Macho 3/4\" x TL 3/4\"" },
      { label: "Presión", value: "PN 16 bar" },
    ],

    specsI18n: {
      es: [
        { label: "Material", value: "Bronce Forjado Sanitario" },
        { label: "Roscas", value: "Macho 3/4\" x TL 3/4\"" },
        { label: "Presión", value: "PN 16 bar" },
      ],
      en: [
        { label: "Material", value: "Sanitary Forged Brass" },
        { label: "Threads", value: "Male 3/4\" x TL 3/4\"" },
        { label: "Pressure", value: "PN 16 bar" },
      ],
      pt: [
        { label: "Material", value: "Latão Forjado Sanitário" },
        { label: "Roscas", value: "Macho 3/4\" x TL 3/4\"" },
        { label: "Pressão", value: "PN 16 bar" },
      ],
      zh: [
        { label: "材料", value: "卫生级锻造黄铜" },
        { label: "螺纹", value: "外螺纹 3/4\" x TL 3/4\"" },
        { label: "压力", value: "PN 16 bar" },
      ],
    },
  },

  // ── 14. KITS DE CONEXIÓN DOMICILIARIA ───────────────────────────────────────
  {
    id: "kit-medidor-sin-caja",
    slug: "kit-domiciliario-medidor-sin-caja",
    code: "KIT-MED-SC",
    categoryId: "kits",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "Kit completo para conexión DN15 (sin caja)",
    diameter: "DN15",
    familyColor: "#2563eb",
    tags: ["homologado", "estandar"],
    technicalSheet: "/productos/Kit Plastico con medidor Plastico.pdf",
    images: [
      "/productos/catalogo/11_kit/1-_con_medidor_sin_caja.jpeg",
      "/productos/catalogo/11_kit/3-con_soporte_s_medidor.jpeg",
    ],
    name: "Kit Domiciliario de Conexión con Medidor",
    description: "Kit completo para conexión de agua con medidor volumétrico Clase C, llave de corte esférica, codos y racores de compresión.",
    nameI18n: {
      es: "Kit Domiciliario de Conexión con Medidor",
      en: "Residential Meter Connection Kit",
      pt: "Kit Domiciliar de Conexão com Hidrômetro",
      zh: "民用入户水表与配件成套组件",
    },
    descriptionI18n: {
      es: "Kit completo para conexión de agua con medidor volumétrico Clase C, llave de corte esférica, codos y racores de compresión.",
      en: "Complete water service kit including Class C volumetric meter, ball shut-off valve, elbows, and compression fittings.",
      pt: "Kit completo para ramal predial com hidrômetro Classe C, válvula de corte, curvas e conexões.",
      zh: "成套供水入户管件包，含 C 级高精度容积水表、塑料切断球阀、弯头与压紧接头。",
    },
    features: [
      "Medidor de agua volumétrico Qmax: 3 m³/h, DN15 Clase C (Norma ISO 4064)",
      "Válvula de corte esférica en tecnopolímero (Norma ISO 14236)",
      "Piezas inyectadas en polipropileno copolímero y resina acetal",
    ],

    featuresI18n: {
      es: [
        "Medidor de agua volumétrico Qmax: 3 m³/h, DN15 Clase C (Norma ISO 4064)",
        "Válvula de corte esférica en tecnopolímero (Norma ISO 14236)",
        "Piezas inyectadas en polipropileno copolímero y resina acetal",
      ],
      en: [
        "Volumetric water meter Qmax: 3 m³/h, DN15 Class C (ISO 4064)",
        "Ball shut-off valve in technical polymer (ISO 14236)",
        "Injected parts in copolymer polypropylene and acetal resin",
      ],
      pt: [
        "Hidrômetro volumétrico Qmax: 3 m³/h, DN15 Classe C (Norma ISO 4064)",
        "Válvula de fechamento esférica em tecnopolímero (Norma ISO 14236)",
        "Peças injetadas em polipropileno copolímero e resina acetal",
      ],
      zh: [
        "容积式水表 Qmax：3 m³/h，DN15 C 级（ISO 4064 标准）",
        "工程塑料球形截止阀（ISO 14236 标准）",
        "共聚聚丙烯与缩醛树脂注塑件",
      ],
    },
    specs: [
      { label: "Medidor", value: "Volumétrico Clase C DN15" },
      { label: "Presión Máxima", value: "PN 16 bar" },
      { label: "Norma", value: "ISO 4064 / ISO 14236" },
    ],

    specsI18n: {
      es: [
        { label: "Medidor", value: "Volumétrico Clase C DN15" },
        { label: "Presión Máxima", value: "PN 16 bar" },
        { label: "Norma", value: "ISO 4064 / ISO 14236" },
      ],
      en: [
        { label: "Meter", value: "Volumetric Class C DN15" },
        { label: "Maximum Pressure", value: "PN 16 bar" },
        { label: "Standard", value: "ISO 4064 / ISO 14236" },
      ],
      pt: [
        { label: "Hidrômetro", value: "Volumétrico Classe C DN15" },
        { label: "Pressão Máxima", value: "PN 16 bar" },
        { label: "Norma", value: "ISO 4064 / ISO 14236" },
      ],
      zh: [
        { label: "水表", value: "容积式 C 级 DN15" },
        { label: "最大压力", value: "PN 16 bar" },
        { label: "标准", value: "ISO 4064 / ISO 14236" },
      ],
    },
  },
  {
    id: "kit-medidor-con-caja",
    slug: "kit-domiciliario-medidor-con-caja",
    code: "KIT-MED-CC",
    categoryId: "kits",
    homologado: true,
    isNew: true,
    inStock: true,
    sizeInfo: "Kit completo con caja compacta 400x200x180 mm",
    diameter: "DN15",
    familyColor: "#2563eb",
    tags: ["homologado", "estandar"],
    technicalSheet: "/productos/Kit Plastico con medidor Plastico.pdf",
    images: [
      "/productos/catalogo/11_kit/2-_con_medidor_con_caja.jpeg",
      "/productos/catalogo/11_kit/4-_con_soporte_sin_medidor_con_caja.jpeg",
    ],
    name: "Kit Domiciliario Completo con Caja de Conexión",
    description: "Solución integral preensamblada que incluye Caja de Conexión Compacta C1400CS, medidor volumétrico clase C, llave de corte y abrazadera.",
    nameI18n: {
      es: "Kit Domiciliario Completo con Caja de Conexión",
      en: "Complete Service Connection Kit with Box",
      pt: "Kit Predial Completo com Caixa de Conexão",
      zh: "含保护箱一体化入户水表成套总成",
    },
    descriptionI18n: {
      es: "Solución integral preensamblada que incluye Caja de Conexión Compacta C1400CS, medidor volumétrico clase C, llave de corte y abrazadera.",
      en: "All-in-one pre-assembled solution including C1400CS compact box, Class C meter, shut-off valve, and saddle.",
      pt: "Solução completa que reúne Caixa Compacta C1400CS, hidrômetro Classe C, registro de corte e abraçadeira.",
      zh: "全套预装配解决方案，包含 C1400CS 紧凑型保护箱、C 级计量水表、切断球阀及分流管件。",
    },
    features: [
      "Todo en un solo embalaje listo para instalar en obra",
      "Caja compacta con resistencia de 3.000 kg",
      "Reduce tiempos de instalación en obra hasta en un 50%",
    ],

    featuresI18n: {
      es: [
        "Todo en un solo embalaje listo para instalar en obra",
        "Caja compacta con resistencia de 3.000 kg",
        "Reduce tiempos de instalación en obra hasta en un 50%",
      ],
      en: [
        "All in a single pack, ready for on-site installation",
        "Compact box with 3,000 kg load resistance",
        "Cuts on-site installation time by up to 50%",
      ],
      pt: [
        "Tudo em uma única embalagem, pronto para instalar na obra",
        "Caixa compacta com resistência de 3.000 kg",
        "Reduz o tempo de instalação na obra em até 50%",
      ],
      zh: [
        "整套包装，现场即装即用",
        "紧凑型箱体，抗压 3000 kg",
        "现场安装时间最多缩短 50%",
      ],
    },
    specs: [
      { label: "Caja", value: "C1400CS (400 × 200 × 180 mm)" },
      { label: "Medidor", value: "Volumétrico DN15 Clase C" },
      { label: "Presión", value: "PN 16 bar" },
    ],

    specsI18n: {
      es: [
        { label: "Caja", value: "C1400CS (400 × 200 × 180 mm)" },
        { label: "Medidor", value: "Volumétrico DN15 Clase C" },
        { label: "Presión", value: "PN 16 bar" },
      ],
      en: [
        { label: "Box", value: "C1400CS (400 × 200 × 180 mm)" },
        { label: "Meter", value: "Volumetric DN15 Class C" },
        { label: "Pressure", value: "PN 16 bar" },
      ],
      pt: [
        { label: "Caixa", value: "C1400CS (400 × 200 × 180 mm)" },
        { label: "Hidrômetro", value: "Volumétrico DN15 Classe C" },
        { label: "Pressão", value: "PN 16 bar" },
      ],
      zh: [
        { label: "箱体", value: "C1400CS (400 × 200 × 180 mm)" },
        { label: "水表", value: "容积式 DN15 C 级" },
        { label: "压力", value: "PN 16 bar" },
      ],
    },
  },

  // ── 15. NIPLES DE CONEXIÓN ─────────────────────────────────────────────────
  {
    id: "nip-dn15-165",
    slug: "niple-conexion-dn15-165",
    code: "NIP165DN15",
    categoryId: "niples",
    homologado: true,
    isNew: false,
    inStock: true,
    sizeInfo: "DN15 - Largo: 165 mm x Rosca 3/4\"",
    diameter: "DN15",
    familyColor: "#475569",
    tags: ["homologado", "estandar"],
    images: ["/productos/catalogo/2-_niple/2-_niple.jpg"],
    name: "Niple de Conexión DN15 (165 x 3/4\")",
    description: "Niple de empalme homologado en polipropileno técnico copolímero de 165 mm de longitud con roscas macho de 3/4\".",
    nameI18n: {
      es: "Niple de Conexión DN15 (165 x 3/4\")",
      en: "Connection Pipe Nipple DN15 (165 x 3/4\")",
      pt: "Niple de Conexão DN15 (165 x 3/4\")",
      zh: "管道短节 / 对丝 DN15 (165 x 3/4\")",
    },
    descriptionI18n: {
      es: "Niple de empalme homologado en polipropileno técnico copolímero de 165 mm de longitud con roscas macho de 3/4\".",
      en: "Approved technical copolymer polypropylene pipe nipple, length 165 mm with 3/4\" male threads.",
      pt: "Nipel homologado em polipropileno copolímero de 165 mm de comprimento com roscas macho de 3/4\".",
      zh: "官方认证共聚聚丙烯管道连接短节，全长 165 mm，双端带 3/4\" 外螺纹。",
    },
    features: [
      "Homologado por los principales entes sanitarios",
      "Roscas mecanizadas con alta precisión para sellado perfecto",
      "Excelente resistencia al golpe de ariete",
    ],

    featuresI18n: {
      es: [
        "Homologado por los principales entes sanitarios",
        "Roscas mecanizadas con alta precisión para sellado perfecto",
        "Excelente resistencia al golpe de ariete",
      ],
      en: [
        "Approved by leading sanitation authorities",
        "Precision-machined threads for a perfect seal",
        "Excellent resistance to water hammer",
      ],
      pt: [
        "Homologado pelos principais órgãos de saneamento",
        "Roscas usinadas com alta precisão para vedação perfeita",
        "Excelente resistência ao golpe de aríete",
      ],
      zh: [
        "获得主要排污机构认证",
        "高精度机加工螺纹，密封完美",
        "优异的抗水锤冲击性能",
      ],
    },
    specs: [
      { label: "Largo", value: "165 mm" },
      { label: "Diámetro", value: "DN15 (Rosca 3/4\" BSP)" },
      { label: "Material", value: "Polipropileno Copolímero" },
    ],

    specsI18n: {
      es: [
        { label: "Largo", value: "165 mm" },
        { label: "Diámetro", value: "DN15 (Rosca 3/4\" BSP)" },
        { label: "Material", value: "Polipropileno Copolímero" },
      ],
      en: [
        { label: "Length", value: "165 mm" },
        { label: "Diameter", value: "DN15 (3/4\" BSP thread)" },
        { label: "Material", value: "Copolymer Polypropylene" },
      ],
      pt: [
        { label: "Comprimento", value: "165 mm" },
        { label: "Diâmetro", value: "DN15 (Rosca 3/4\" BSP)" },
        { label: "Material", value: "Polipropileno Copolímero" },
      ],
      zh: [
        { label: "长度", value: "165 mm" },
        { label: "直径", value: "DN15（3/4\" BSP 螺纹）" },
        { label: "材料", value: "共聚聚丙烯" },
      ],
    },
  },

  // ── 16. SISTEMAS GRUPALES ──────────────────────────────────────────────────
  {
    id: "grp-conjunto-integral",
    slug: "sistema-grupal-acometidas",
    code: "GRP-INT",
    categoryId: "grupales",
    homologado: true,
    isNew: true,
    inStock: true,
    sizeInfo: "Configuración modular en batería",
    diameter: "DN15 a DN50",
    familyColor: "#1e3a8a",
    tags: ["homologado", "estandar"],
    images: [
      "/productos/catalogo/22_grupales/grupal_cajas.jpeg",
      "/productos/catalogo/22_grupales/grupal_medidores.jpeg",
      "/productos/catalogo/22_grupales/grupal_abrazaderas.jpeg",
    ],
    name: "Sistema Grupal de Acometida y Medición",
    description: "Conjunto integral en batería para acometidas múltiples de agua en complejos habitacionales, edificios y loteos industriales.",
    nameI18n: {
      es: "Sistema Grupal de Acometida y Medición",
      en: "Group Metering & Distribution System",
      pt: "Sistema Coletivo de Medição e Distribuição",
      zh: "多表集中配水与计量综合系统",
    },
    descriptionI18n: {
      es: "Conjunto integral en batería para acometidas múltiples de agua en complejos habitacionales, edificios y loteos industriales.",
      en: "Modular battery manifold configuration for multiple water connections in housing complexes and industrial zones.",
      pt: "Conjunto em bateria para múltiplas ligações de água em condomínios e loteamentos industriais.",
      zh: "面向高层住宅、居住小区及工业园区集中水表箱排布与集中供水管道总成方案。",
    },
    features: [
      "Montaje ordenado y compacto en espacios reducidos",
      "Facilidad de mantenimiento e individualización de cortes",
      "Cumplimiento integral con normas técnicas de las prestatarias",
    ],

    featuresI18n: {
      es: [
        "Montaje ordenado y compacto en espacios reducidos",
        "Facilidad de mantenimiento e individualización de cortes",
        "Cumplimiento integral con normas técnicas de las prestatarias",
      ],
      en: [
        "Neat, compact assembly in tight spaces",
        "Easy maintenance with individual shut-off",
        "Full compliance with utility technical standards",
      ],
      pt: [
        "Montagem organizada e compacta em espaços reduzidos",
        "Fácil manutenção e individualização dos cortes",
        "Conformidade total com as normas técnicas das concessionárias",
      ],
      zh: [
        "狭小空间内整齐紧凑安装",
        "维护便捷，可单独切断",
        "全面符合供水机构技术标准",
      ],
    },
    specs: [
      { label: "Configuración", value: "Batería Modular de Medición" },
      { label: "Componentes", value: "Cajas + Colector + Medidores + Válvulas" },
      { label: "Norma", value: "ISO 9001 / IRAM" },
    ],

    specsI18n: {
      es: [
        { label: "Configuración", value: "Batería Modular de Medición" },
        { label: "Componentes", value: "Cajas + Colector + Medidores + Válvulas" },
        { label: "Norma", value: "ISO 9001 / IRAM" },
      ],
      en: [
        { label: "Configuration", value: "Modular Meter Battery" },
        { label: "Components", value: "Boxes + Manifold + Meters + Valves" },
        { label: "Standard", value: "ISO 9001 / IRAM" },
      ],
      pt: [
        { label: "Configuração", value: "Bateria Modular de Medição" },
        { label: "Componentes", value: "Caixas + Coletor + Hidrômetros + Válvulas" },
        { label: "Norma", value: "ISO 9001 / IRAM" },
      ],
      zh: [
        { label: "配置", value: "模块化计量组" },
        { label: "组件", value: "箱体 + 集水器 + 水表 + 阀门" },
        { label: "标准", value: "ISO 9001 / IRAM" },
      ],
    },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// FILTROS DE ARQUITECTURA / APLICACIÓN
// ─────────────────────────────────────────────────────────────────────────────
export const architectureFilters = [
  "Redes de Agua Potable",
  "Saneamiento Cloacal",
  "Medición y Corte",
  "Reparación de Cañerías",
  "Toma de Carga",
  "Derivación Domiciliaria",
  "Soporte y Fijación",
  "Gas Natural",
  "Riego y Agro",
];

// ─────────────────────────────────────────────────────────────────────────────
// FUNCIONES AUXILIARES ASÍNCRONAS
// ─────────────────────────────────────────────────────────────────────────────
export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}

export async function getProductsByCategory(categoryId: string): Promise<Product[]> {
  return products.filter((p) => p.categoryId === categoryId);
}

export async function getNewProducts(): Promise<Product[]> {
  return products.filter((p) => p.isNew);
}
