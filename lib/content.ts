// Todo el contenido del sitio vive aquí: los componentes solo lo dibujan.

export const site = {
  url: "https://tobben.site/portafolio/tobben",
  name: "David Cabezas",
  title: "David Cabezas · Full-stack y agentes de IA",
  description:
    "Diseño y construyo plataformas donde la IA hace el trabajo pesado y una persona firma: agentes, copilotos, tiendas y apps Android, de la base de datos a producción.",
  email: "david.cabezas.armando@gmail.com",
  github: "https://github.com/TobbenTT",
  linkedin: "https://www.linkedin.com/in/david-cabezas-a91554284",
  corp: "https://tobben.site",
} as const;

export const nav = [
  { href: "#trabajo", label: "Trabajo" },
  { href: "#patron", label: "El patrón" },
  { href: "#propios", label: "Proyectos" },
  { href: "#infra", label: "Infraestructura" },
  { href: "#trayectoria", label: "Trayectoria" },
] as const;

export const shapes = ["agentes de IA", "tiendas online", "apps Android", "infraestructura"] as const;

export const marquee = {
  tech: ["TypeScript", "Python", "Kotlin", "C#", "Next.js", "React", "Node", "FastAPI", "PostgreSQL", "Docker", "Caddy", "Claude"],
  disciplines: ["Operaciones", "Mantenimiento", "Seguridad", "Contratos", "Ingeniería", "Finanzas", "Personas", "IT/OT"],
} as const;

export const manifesto =
  "Los agentes proponen y elaboran. Una persona decide y firma. Cada cambio nace de un ticket, lleva su prueba y deja evidencia.";

export const stats = [
  { n: 969, label: "PR fusionados en los repos de VSC" },
  { n: 419, label: "en MagORAI, la plataforma multiagente" },
  { n: 468, label: "en MagEAM, gestión de activos" },
] as const;

export const featured = {
  tag: "ValueStrategy Consulting · plataforma",
  title: "MagORAI",
  desc: "Agentes expertos por disciplina preparan los entregables que una planta industrial necesita para empezar a operar. Citan sus fuentes; un experto revisa, corrige y aprueba.",
  nums: [
    { n: "~60", label: "tablas migradas a PostgreSQL" },
    { n: "+10", label: "disciplinas con copiloto" },
    { n: "miles", label: "de pruebas en el CI" },
  ],
} as const;

export type VizId = "flow" | "cube" | "anon" | "rounds" | "diff" | "dots" | "gantt" | "merge" | "kpi";

export type WorkItem = {
  viz: VizId;
  tag: string;
  product: "vsc" | "magorai" | "mageam";
  title: string;
  desc: string;
  stack: string;
};

export const work: WorkItem[] = [
  {
    viz: "flow",
    tag: "VSC · agentes autónomos",
    product: "vsc",
    title: "Agente de desarrollo",
    desc: "Toma tickets, programa con pruebas y abre PR para que los revise una persona. Corre solo, como servicio.",
    stack: "Claude Code · Python · Linux",
  },
  {
    viz: "cube",
    tag: "MagORAI · modelo de la planta",
    product: "magorai",
    title: "Visor 3D y 4D",
    desc: "«Muéstrame la bomba en el modelo» y el copiloto enfoca el equipo. TAG sobre el 3D, navegación con teclado y una capa con fechas y retrasos.",
    stack: "React Three Fiber · three.js · TypeScript",
  },
  {
    viz: "anon",
    tag: "MagORAI · privacidad",
    product: "magorai",
    title: "Anonimizador",
    desc: "Nombres, RUT, teléfonos y correos se tapan antes de llegar al modelo de IA, y vuelven a su sitio en el entregable.",
    stack: "Python · Node.js",
  },
  {
    viz: "rounds",
    tag: "MagORAI · planificación",
    product: "magorai",
    title: "Mapas de decisiones",
    desc: "Pregunta por rondas y recomienda una respuesta en cada una. Las decisiones se vuelven especificación, plan y tickets que se ejecutan de seguido.",
    stack: "Claude · Node.js · React",
  },
  {
    viz: "diff",
    tag: "MagORAI · lectura cruzada",
    product: "magorai",
    title: "Prisma",
    desc: "Lee en segundo plano cada documento que llega y marca las contradicciones entre documentos y los retrasos contra el programa, con sus citas.",
    stack: "Node.js · PostgreSQL · Claude",
  },
  {
    viz: "dots",
    tag: "MagORAI · calidad de IA",
    product: "magorai",
    title: "Arnés de evaluación",
    desc: "Casos de referencia que corren de noche contra cada skill. Si cambia una sección que otra cita, pide volver a probar a quien la cita.",
    stack: "Python · pytest",
  },
  {
    viz: "gantt",
    tag: "MagEAM · mantenimiento",
    product: "mageam",
    title: "Programación",
    desc: "Tablero de cuatro cuadrantes con Carta Gantt por puesto. «Arma el programa» desde el backlog y «Ajustar el programa» ante conflictos.",
    stack: "FastAPI · React · PostgreSQL",
  },
  {
    viz: "merge",
    tag: "MagEAM · avisos",
    product: "mageam",
    title: "Avisos con IA",
    desc: "La IA propone operaciones, puesto, materiales y prioridad, y agrupa los avisos repetidos del mismo equipo y síntoma en una sola orden.",
    stack: "FastAPI · Claude",
  },
  {
    viz: "kpi",
    tag: "MagEAM · indicadores",
    product: "mageam",
    title: "KPIs con datos reales",
    desc: "MTBF y MTBM con meta y semáforo, backlog priorizado y horas por especialidad. Cada pantalla se descarga en PDF.",
    stack: "FastAPI · React",
  },
];

export const pattern = {
  steps: [
    { n: "01", t: "El modelo propone", d: "Entiende la petición y arma una propuesta concreta." },
    { n: "02", t: "El servidor valida", d: "Tiene dueño, caduca y sirve una sola vez." },
    { n: "03", t: "La persona confirma", d: "Un botón. Nada se ejecuta sin aprobación." },
    { n: "04", t: "Queda registrado", d: "Un historial en el que solo se añade." },
  ],
  requests: [
    { q: "Crea una orden de trabajo para la bomba B-12", title: "Crear orden de trabajo", detail: "Bomba B-12 · prioridad alta", done: "Orden de trabajo creada" },
    { q: "Mueve el aviso de la correa al jueves", title: "Mover fecha del aviso", detail: "Correa transportadora · nuevo inicio: jueves", done: "Fecha actualizada" },
    { q: "Genera el plan de mantenimiento en Word", title: "Generar documento", detail: "Plan de mantenimiento · formato corporativo", done: "Documento listo para descargar" },
  ],
  checks: ["Permisos sobre el proyecto", "Propuesta vigente", "Sin uso previo"],
} as const;

export type Shot = { src: string; w: number; h: number; alt: string };

export type Project = {
  tag: string;
  accent: "mint" | "indigo";
  title: string;
  desc: string;
  stack: string;
  front: Shot;
  back?: Shot;
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    tag: "TobbenCorp · tienda + app Android",
    accent: "mint",
    title: "EpicAnimes",
    desc: "Tienda de artículos de anime con web en React, API en Node y PostgreSQL. La app Android es la caja del local: ventas en tienda o evento escaneando códigos, programa de socios, entrada de mercadería y conteo de inventario.",
    stack: "React · Node · PostgreSQL · Kotlin · Compose",
    front: { src: "/portafolio/tobben/shots/epicanimes-inicio.webp", w: 504, h: 1008, alt: "Pantalla de inicio de la app de EpicAnimes" },
    back: { src: "/portafolio/tobben/shots/epicanimes-ventas.webp", w: 504, h: 1008, alt: "" },
    link: { href: "https://epicanimes.cl", label: "epicanimes.cl" },
  },
  {
    tag: "Cliente · sitio + app Android",
    accent: "indigo",
    title: "Funeraria Rey David",
    desc: "Sitio con obituarios, galería, comentarios y guía de trámites, más su API REST y panel de administración. La app Android lleva los obituarios y los servicios al teléfono.",
    stack: "PHP · API REST · Kotlin · Compose",
    front: { src: "/portafolio/tobben/shots/funeraria-web.webp", w: 504, h: 1091, alt: "Sitio de Funeraria Rey David visto en un teléfono" },
    link: { href: "https://funerariareydavid.cl", label: "funerariareydavid.cl" },
  },
  {
    tag: "Personal · app Android",
    accent: "indigo",
    title: "MeAlcanza",
    desc: "Calculadora de vivienda para Chile: te dice si te alcanza para arrendar o comprar, cuánto te queda cada mes y cuánta plata necesitas para entrar. Funciona sin conexión y sin cuentas.",
    stack: "Kotlin · Compose · Room",
    front: { src: "/portafolio/tobben/shots/mealcanza-resultado.webp", w: 504, h: 1120, alt: "Pantalla de resultado de MeAlcanza" },
    back: { src: "/portafolio/tobben/shots/mealcanza-inicio.webp", w: 504, h: 1120, alt: "" },
  },
  {
    tag: "TobbenCorp · tienda + app Android",
    accent: "mint",
    title: "MascotasFullChile",
    desc: "Tienda online para mascotas y su app nativa: catálogo, carrito, pago con Webpay, cuenta con Google y 2FA, y administración con inventario por código de barras.",
    stack: "Next.js · PostgreSQL · Kotlin · Compose",
    front: { src: "/portafolio/tobben/shots/mascotas-web.webp", w: 504, h: 1091, alt: "Tienda de MascotasFullChile vista en un teléfono" },
    link: { href: "https://mascotasfullchile.cloud", label: "mascotasfullchile.cloud" },
  },
];

export const infra = {
  pipeline: ["git push", "GitHub Actions", "Docker", "Caddy + TLS"],
  target: "*.demos.tobben.site",
  pillars: [
    { t: "Contenedores aislados", d: "Cada demo corre con límites de memoria y CPU, y sin salida a internet." },
    { t: "Vuelta atrás automática", d: "Si la versión nueva no responde, la VPS vuelve sola a la anterior." },
    { t: "Monitoreo cada 10 minutos", d: "Sitios y certificados. Si algo cae abre un aviso; cuando vuelve, lo cierra solo." },
  ],
} as const;

export const timeline = [
  { y: "Hoy", t: "ValueStrategy Consulting", d: "Desarrollo full-stack de MagORAI y MagEAM: copilotos, seguridad, calidad y agentes autónomos." },
  { y: "Hoy", t: "Fundador de TobbenCorp", d: "Casa de marcas: sitios, tiendas y herramientas para negocios, con infraestructura propia." },
  { y: "2024", t: "Cloud, redes y metodología", d: "AWS Cloud Foundations, CCNA y Scrum Foundation." },
  { y: "2023", t: "Ingeniería Informática en INACAP", d: "Algoritmos, bases de datos y los primeros proyectos con IA." },
] as const;

export const certs = [
  { n: "Scrum Foundation Professional", i: "CertiProf · 2024" },
  { n: "CCNA: Introduction to Networks", i: "Cisco · 2024" },
  { n: "AWS Academy Cloud Foundations", i: "AWS · 2024" },
  { n: "Python 101 for Data Science", i: "IBM · 2023" },
  { n: "Introduction to Cybersecurity", i: "Cisco · 2023" },
] as const;
