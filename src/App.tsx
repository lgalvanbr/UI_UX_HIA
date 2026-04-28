import { BookOpen, LayoutTemplate, Database, Server, Rocket, Play, Settings, Menu, HelpCircle, ChevronRight, Download, LinkIcon, BarChart3, Info, Monitor, Terminal, Layers } from 'lucide-react';
import { useState, useEffect, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'motion/react';

const NAV_ITEMS = [
  { id: 'estructura-proyecto', icon: <BookOpen size={16} />, label: "Estructura de Explicación" },
  { id: 'principios-ui', icon: <Layers size={16} />, label: "Principios UI/UX Base" },
  { id: 'pantallas-clave', icon: <Monitor size={16} />, label: "Diseño de Pantallas" },
  { id: 'arquitectura', icon: <Database size={16} />, label: "Arquitectura & Datos" },
  { id: 'prompts', icon: <Terminal size={16} />, label: "Prompts de Modelado" },
];

const CONTENT_DATA = {
  'estructura-proyecto': {
    title: 'Estructurando tu Proyecto',
    description: '¡Hola! Cuando vas a presentar tu proyecto académico o de grado, una buena documentación debe responder rápidamente a tus evaluadores: ¿Qué problema resuelves?, ¿Cómo funciona tu solución?, ¿Qué valor aporta? y ¿Qué límites tiene?',
    theory: [
      {
        subtitle: "La importancia de la documentación en tu carrera",
        text: "Durante tu formación y futura vida profesional, recuerda que el código es solo una parte de la solución. La confianza de tus profesores o futuros clientes se construye a través de una documentación clara. Tu página de explicación actúa como el puente entre la teoría compleja y la aplicación práctica. Debes estar listo para justificar por qué elegiste ciertas tecnologías y cómo controlas los riesgos de la IA.",
        diagram: (
          <div className="mt-5 p-4 border border-border bg-[#050505] rounded-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:16px_16px]"></div>
            <div className="relative z-10 flex flex-col gap-3">
              <div className="h-10 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center text-sm text-primary font-medium shadow-[0_0_15px_rgba(0,163,224,0.1)]">1. Hero (Problema)</div>
              <div className="flex gap-3">
                 <div className="h-24 flex-[1.5] bg-card border border-border rounded-lg flex flex-col items-center justify-center text-xs text-muted-foreground p-3 text-center transition-colors group-hover:border-primary/50">
                    <Database size={16} className="mb-2 opacity-50" />
                    <span>Sistema & Datos</span>
                 </div>
                 <div className="h-24 flex-1 bg-card border border-border rounded-lg flex flex-col items-center justify-center text-xs text-muted-foreground p-3 text-center transition-colors group-hover:border-accent-foreground/50">
                    <Layers size={16} className="mb-2 opacity-50" />
                    <span>Flujo UX/UI</span>
                 </div>
              </div>
              <div className="h-10 bg-accent-foreground/10 border border-accent-foreground/30 rounded-lg flex gap-2 items-center justify-center text-sm text-accent-foreground font-medium shadow-[0_0_15px_rgba(229,192,123,0.05)]">
                 <Terminal size={14} /> IA Aplicada & Guardrails
              </div>
            </div>
          </div>
        )
      },
      {
         subtitle: "Secciones Maestras Sugeridas para tu Documento",
         text: "• El Problema (The Pain): Describe qué duele hoy sin tu proyecto. Usa datos: 'El proceso actual toma 40 horas'.\n• La Propuesta: ¿Qué hace tu sistema de manera única e innovadora?\n• Arquitectura de Sistemas: Diagrama los componentes, desde la interfaz de usuario hasta la base de datos o LLM.\n• Gestión de Riesgos: Si la IA se equivoca, ¿cómo lo previenes? Define tus mecanismos de seguridad."
      },
      {
         subtitle: "Niveles de Lectura para tus Evaluadores",
         text: "Diseña pensando en quién revisará tu proyecto:\n1. El Jurado o Profesor: Generalmente leerán tu introducción y los resultados clave.\n2. El Usuario de Prueba: Buscará un manual rápido de 'Cómo usar la aplicación'.\n3. El Desarrollador o Asesor Técnico: Se enfocará en tus diagramas, estructura de datos y eficiencia del código."
      }
    ],
    cards: [
      { id: 1, title: 'Menos texto, más esquemas', desc: 'Sustituye párrafos densos con diagramas modulares de flujo de información. Usa tarjetas y viñetas.' },
      { id: 2, title: 'Transparencia de IA', desc: 'Muestra a la IA como asistente, indicando qué variables toma para predecir y cómo mitigas sus riesgos.' }
    ],
    resources: [
      { title: "Storytelling en Tech", desc: "Cómo estructurar el problema a solucionar." },
      { title: "Arquitecturas Limpias", desc: "Patrones visuales para diagramas lógicos." }
    ],
    prompt: (
      <>
        <span className="text-primary font-bold">Actúa como:</span> UX Writer Técnico.<br/><br/>
        <span className="text-accent-foreground font-bold">Contexto:</span> Necesito escribir una página de explicación para un proyecto de [Tema].<br/>
        Audiencia: [Docente/Jurado/Cliente técnico]. Tono: Claro, profesional, sin exageraciones.<br/><br/>
        <span className="text-[#98c379] font-bold">Estructura obligatoria a generar:</span><br/>
        1. Problema<br/>
        2. Solución<br/>
        3. Arquitectura<br/>
        4. Datos<br/>
        5. IA aplicada<br/>
        6. Resultados<br/>
        7. Limitaciones<br/>
        8. Próximos pasos<br/><br/>
        <span className="text-[#e5c07b] font-bold">Output:</span> Entrega el texto final en Markdown, con bullets y lenguaje sencillo.
      </>
    )
  },
  'principios-ui': {
    title: 'Principios Base de UI/UX Técnica',
    description: 'Aprende a crear interfaces consistentes y claras para tus herramientas de ingeniería. Tu frontend no solo debe verse bonito, debe comunicarle al usuario el estado real de tu sistema y reducir cualquier confusión.',
    theory: [
      {
        subtitle: "1. Claridad General vs Aglomeración de Datos",
        text: "En tus dashboards, tu impulso natural será mostrar todas las variables posibles. Sin embargo, la sobrecarga cognitiva confundirá a tus usuarios. Aplica la 'Ley de Miller': agrupa los datos por contexto y usa jerarquías visuales claras para que no se saturen."
      },
      {
        subtitle: "2. Consistencia Semántica y Tonal",
        text: "Asegúrate de que los colores en tu app signifiquen lo mismo siempre. Si usas el verde para un éxito, no lo uses para un botón de 'Configuración'. Utiliza una estructura tipográfica clara: Títulos grandes para secciones, y texto más pequeño o de otro color para los metadatos."
      },
      {
        subtitle: "3. Trazabilidad y Mapas de Estado",
        text: "Especialmente cuando integres respuestas de IA, tu usuario debe saber CUÁNDO tu app está pensando. Te recomiendo programar siempre estados de carga (skeletons), estados vacíos (empty states) y estados de error con rutas para recuperarse. ¡Nunca dejes la pantalla congelada!",
        diagram: (
          <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
             <div className="p-4 border border-border rounded-xl bg-card flex flex-col items-center gap-3 shadow-sm">
                <div className="w-8 h-8 rounded-full border-2 border-muted-foreground/30 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full"></div>
                </div>
                <div className="text-[11px] font-mono text-muted-foreground">STATE: IDLE</div>
             </div>
             <div className="p-4 border border-primary/30 rounded-xl bg-primary/5 flex flex-col items-center gap-3 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-primary/20">
                   <div className="h-full w-1/3 bg-primary animate-[translate_2s_infinite_linear]"></div>
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
                <div className="text-[11px] font-mono text-primary">STATE: FETCHING</div>
             </div>
             <div className="p-4 border border-green-500/30 rounded-xl bg-green-500/5 flex flex-col items-center gap-3 shadow-sm">
                <div className="w-8 h-8 rounded-full border-2 border-green-500 bg-green-500/10 flex items-center justify-center">
                  <span className="text-green-500 text-sm font-bold">✓</span>
                </div>
                <div className="text-[11px] font-mono text-green-500">STATE: SUCCESS</div>
             </div>
             <div className="p-4 border border-red-500/30 rounded-xl bg-red-500/5 flex flex-col items-center gap-3 shadow-sm">
                <div className="w-8 h-8 rounded-full border-2 border-red-500 bg-red-500/10 flex items-center justify-center">
                  <span className="text-red-500 text-sm font-bold">!</span>
                </div>
                <div className="text-[11px] font-mono text-red-500">STATE: ERROR</div>
             </div>
          </div>
        )
      },
      {
        subtitle: "4. Diferenciación de Origen de Datos",
        text: "Si tu proyecto mezcla datos reales con predicciones, es vital marcar qué datos vienen de 'Sensores/BD' y cuáles son 'Estimaciones de la IA'. Usa distintivos visuales (como un ícono ✨) para evitar que tu evaluador tome una sugerencia como si fuera un hecho."
      }
    ],
    cards: [
      { id: 1, title: 'Ley de Fitts UI', desc: 'Haz que las interacciones clave sean amigables para el cursor y los toques en móvil (Mínimo 44px de altura).' },
      { id: 2, title: 'Skeleton Loading', desc: 'En sistemas lentos, evita la pantalla blanca. Usa pre-loaders con la silueta de los datos esperados.' }
    ],
    resources: [
      { title: "Refactoring UI", desc: "El libro de diseño para desarrolladores web." },
      { title: "Nielsen Norman", desc: "Heurísticas de usabilidad rigurosas." }
    ],
    prompt: (
      <>
        <span className="text-primary font-bold">Actúa como:</span> Full-Stack Architect y Product Designer.<br/><br/>
        <span className="text-accent-foreground font-bold">Tarea:</span> Con base en esta funcionalidad [descripción de la vista a crear]:<br/><br/>
        <span className="text-[#98c379] font-bold">Propón:</span><br/>
        - Endpoints REST con ejemplos request/response<br/>
        - Estado UI por endpoint (loading, success, empty, error)<br/>
        - Manejo de errores y mensajes predecibles para usuario final<br/>
        - Recomendaciones de performance en consultas y renderizado
      </>
    )
  },
  'pantallas-clave': {
    title: 'Diseño de Pantallas',
    description: 'Aprende nuestra metodología para construir las interfaces de tus proyectos. No comiences a programar sin antes tener un mapa claro de tus pantallas.',
    theory: [
      {
        subtitle: "1. Diagramación y Arquitectura",
        text: "Antes de abrir el editor de código, toma una hoja de papel y diagrama cómo conectas todas las vistas (sitemap) y los pasos que da tu usuario (user flow). Un ejemplo clásico es: [Login] → [Dashboard] → [Vista de Detalle] → [Formulario o IA].",
        diagram: (
          <div className="mt-5 p-5 border border-border bg-[#050505] rounded-xl overflow-x-auto shadow-inner">
            <div className="flex min-w-max items-center gap-3 text-xs font-mono">
               <div className="px-4 py-2.5 bg-card border border-border rounded-lg text-muted-foreground shadow-sm">/login</div>
               <div className="text-muted-foreground/50 border-t-2 border-dashed border-border w-6"></div>
               <div className="px-4 py-2.5 bg-primary/10 border border-primary/30 rounded-lg text-primary shadow-sm hover:bg-primary/20 transition-colors">/dashboard</div>
               <div className="text-primary/50 border-t-2 border-dashed border-primary/50 w-6"></div>
               <div className="flex flex-col gap-2">
                 <div className="flex items-center gap-3">
                   <div className="px-4 py-2 bg-card border border-border rounded-lg text-muted-foreground shadow-sm">/dataset-grid</div>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="px-4 py-2 bg-accent-foreground/10 border border-accent-foreground/30 rounded-lg text-accent-foreground shadow-sm flex items-center gap-2">
                     <Terminal size={12}/> /ai-insights
                   </div>
                 </div>
               </div>
            </div>
          </div>
        )
      },
      {
        subtitle: "2. Tu Flujo de Trabajo Iterativo",
        text: "Cuando construyes con IA, no esperes que todo salga perfecto al principio. Tu ciclo debe ser:\n1) Prototipado rápido: Lleva tu esquema en papel a un prompt.\n2) Modelado Visual: Deja que la IA haga la versión 1.\n3) Evaluación: Prueba haciendo clics, ¿es intuitivo?\n4) Refinamiento: Usa prompts específicos para arreglar la UX."
      },
      {
        subtitle: "3. Pantallas Técnicas que Vas a Necesitar",
        text: "Casi todos sus proyectos van a requerir estas tres vistas base:\n• El Dashboard (Visión general): Muéstrale a tu jurado 3-5 KPIs clave de tu solución.\n• Exploración (Listados): Tu base de datos mostrada en tablas con filtros efectivos.\n• Visor de Detalles: La vista donde presentas la predicción o resultado de la IA para un único caso."
      },
      {
        subtitle: "4. Aprovecha los Asistentes de IA",
        text: "Saber usar las herramientas acelerará tu proyecto de grado:\n• Claude: Pide maquetas en 'Claude Artifacts' y luego únelas a tu sistema con terminal (Claude Code).\n• Google AI Studio: Usa Antigravity para modelar lógicas pesadas y componentes web complejos dando instrucciones directas.\n• OpenAI Canvas: Úsalo cuando necesites refinar pequeños componentes de tu código.",
        diagram: (
          <div className="mt-5 grid grid-cols-1 gap-3">
             {/* Ecosistema Claude */}
             <div className="p-4 border border-orange-500/30 bg-orange-500/5 rounded-xl flex flex-col md:flex-row gap-4 items-center group shadow-sm transition-colors hover:border-orange-500/50">
                <div className="w-24 text-center">
                   <div className="w-10 h-10 mx-auto bg-orange-500/10 border-2 border-orange-500/50 rounded-lg flex items-center justify-center mb-1">
                      <span className="text-orange-500 font-serif font-bold text-lg">C</span>
                   </div>
                   <span className="text-[11px] font-bold text-orange-500 font-mono tracking-wider uppercase">Claude</span>
                </div>
                <div className="flex-1 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono w-full">
                  <div className="w-full sm:flex-1 p-2.5 border border-orange-500/20 bg-card rounded text-center text-muted-foreground shadow-sm">
                     <span className="text-orange-400 font-bold block mb-1">UI Artifacts</span>
                     Prototipo Visual
                  </div>
                  <div className="text-orange-500/50 rotate-90 sm:rotate-0">→</div>
                  <div className="w-full sm:flex-1 p-2.5 border border-orange-500/40 bg-orange-500/10 rounded text-center text-orange-200 shadow-sm">
                     <span className="text-orange-400 font-bold block mb-1">Claude Code</span>
                     Terminal Agent API
                  </div>
                  <div className="text-orange-500/50 rotate-90 sm:rotate-0">→</div>
                  <div className="w-full sm:flex-1 p-2.5 border border-orange-500/20 bg-card rounded text-center text-muted-foreground shadow-sm">
                     <span className="text-orange-400 font-bold block mb-1">System</span>
                     Backend + Frontend
                  </div>
                </div>
             </div>

             {/* Ecosistema Google */}
             <div className="p-4 border border-primary/30 bg-primary/5 rounded-xl flex flex-col md:flex-row gap-4 items-center group shadow-sm transition-colors hover:border-primary/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,163,224,0.1)_0,transparent_70%)] pointer-events-none"></div>
                <div className="w-24 text-center z-10">
                   <div className="w-10 h-10 mx-auto bg-primary/10 border-2 border-primary/50 rounded-full flex items-center justify-center mb-1">
                      <span className="text-primary font-sans font-bold text-lg">G</span>
                   </div>
                   <span className="text-[11px] font-bold text-primary font-mono tracking-wider uppercase">Google</span>
                </div>
                <div className="flex-1 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono w-full z-10 relative">
                  <div className="w-full sm:flex-1 p-2.5 border border-primary/20 bg-card rounded text-center text-muted-foreground shadow-sm z-10">
                     <span className="text-primary font-bold block mb-1">Build AI</span>
                     Generación Base
                  </div>
                  <div className="text-primary/50 z-10 bg-background/80 rounded-full px-1">⇄</div>
                  <div className="w-full sm:flex-[1.5] p-2.5 border border-primary/50 bg-primary/20 rounded-lg text-center text-primary-foreground shadow-sm z-10 transform scale-100 group-hover:scale-105 transition-transform shadow-[0_0_15px_rgba(0,163,224,0.2)]">
                     <span className="font-bold text-primary block mb-1">Antigravity / Gemini</span>
                     Iteraciones en Contexto y Lógica
                  </div>
                  <div className="text-primary/50 z-10 bg-background/80 rounded-full px-1">→</div>
                  <div className="w-full sm:flex-1 p-2.5 border border-primary/20 bg-card rounded text-center text-muted-foreground shadow-sm z-10">
                     <span className="text-primary font-bold block mb-1">Applet</span>
                     Lógica Compleja
                  </div>
                  
                  {/* Loop Line Desktop */}
                  <div className="hidden sm:block absolute top-[15px] left-[15%] right-[15%] h-8 border-t border-dashed border-primary/40 rounded-t-xl -translate-y-full pointer-events-none z-0">
                     <div className="absolute top-[-3px] left-1/2 w-1.5 h-1.5 bg-primary rounded-full -translate-x-1/2"></div>
                  </div>
                </div>
             </div>

             {/* Ecosistema OpenAI */}
             <div className="p-4 border border-green-500/30 bg-green-500/5 rounded-xl flex flex-col md:flex-row gap-4 items-center group shadow-sm transition-colors hover:border-green-500/50">
                <div className="w-24 text-center">
                   <div className="w-10 h-10 mx-auto bg-green-500/10 border-2 border-green-500/50 rounded-xl flex items-center justify-center mb-1 rotate-45">
                      <span className="text-green-500 font-sans font-bold text-lg -rotate-45">O</span>
                   </div>
                   <span className="text-[11px] font-bold text-green-500 font-mono tracking-wider uppercase">OpenAI</span>
                </div>
                <div className="flex-1 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono w-full">
                  <div className="w-full sm:flex-1 p-2.5 border border-green-500/20 bg-card rounded text-center text-muted-foreground shadow-sm">
                     <span className="text-green-400 font-bold block mb-1">Chat Window</span>
                     Layout / Requisitos
                  </div>
                  <div className="text-green-500/50 rotate-90 sm:rotate-0">↬</div>
                  <div className="w-full sm:flex-[2] p-2.5 flex flex-col gap-1 border border-green-500/40 bg-green-500/10 rounded text-center text-green-200 shadow-sm relative overflow-hidden">
                     <span className="text-green-400 font-bold block relative z-10">Canvas / Codex</span>
                     <span className="relative z-10">Edición Colaborativa de Fragmentos</span>
                     {/* Cursor animation */}
                     <div className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-4 border-l-2 border-t-2 border-green-400 skew-x-[-15deg]"></div>
                  </div>
                </div>
             </div>
          </div>
        )
      }
    ],
    cards: [
      { id: 1, title: 'Diagramas de Flujo (User Flow)', desc: 'Visualiza la ruta del usuario con esquemas antes de programar la navegación.' },
      { id: 2, title: 'Human-in-the-Loop', desc: 'No aceptes el primer output de la IA. Repite el ciclo: Revisa, Ajusta, Genera.' }
    ],
    resources: [
      { title: "Mermaid.js UX Flows", desc: "Diagramas de flujo generados desde texto." },
      { title: "Iterative Design Process", desc: "El ciclo constante de prototipado y pruebas." }
    ],
    prompt: (
       <>
        <span className="text-primary font-bold">Actúa como:</span> Senior UX Architect.<br/><br/>
        <span className="text-accent-foreground font-bold">Tarea:</span> Voy a construir una vista para [propósito general].<br/><br/>
        <span className="text-[#98c379] font-bold">Instrucción:</span><br/>
        Genera un diagrama de flujo y esquema (Wireframe en texto) aplicando esto:<br/>
        1. Desglosa los pasos del usuario (User Flow).<br/>
        2. Divide la interfaz en Header, Main Content (Tablas/Gráficas) y Sidebar.<br/>
        3. Identifica dónde se validarán datos sensibles o predicciones de IA.<br/><br/>
        <span className="text-[#e5c07b] font-bold">Devuelve:</span> La estructura modular en Markdown para luego dársela al LLM.
      </>
    )
  },
  'arquitectura': {
    title: 'Conexión y Arquitectura de Datos',
    description: 'El flujo de la verdad. Tu frontend debe ser solo la presentación, el backend dicta las reglas y la base de datos almacena. La IA solo asiste.',
    theory: [
      {
        subtitle: "Single Source of Truth (SSOT)",
        text: "Regla de oro de ingeniería: tu interfaz (Frontend) nunca debe inventar datos ni hacer cálculos críticos. Su única responsabilidad es ser el espejo de tu servidor. Centraliza todas las reglas de negocio en tu Backend."
      },
      {
        subtitle: "Pipelines ETL y Calidad de Datos",
        text: "Antes de que un dato llegue a tu pantalla, límpialo. En tus proyectos verás el término ETL (Extract, Transform, Load). Esto significa que si un sensor o usuario envía un dato erróneo (un valor nulo o gigante), tu sistema debe atraparlo y normalizarlo para que tu aplicación no falle.",
        diagram: (
          <div className="mt-5 p-5 border border-border bg-[#050505] rounded-xl flex flex-col md:flex-row gap-4 justify-between items-center overflow-x-auto shadow-inner relative">
             <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,163,224,0.05)_0,transparent_100%)] pointer-events-none"></div>
             <div className="flex flex-col gap-2 items-center flex-1 min-w-[80px] z-10">
                <Database size={24} className="text-muted-foreground opacity-60" />
                <span className="text-[10px] text-muted-foreground font-mono bg-card px-2 py-1 rounded border border-border">Data Source</span>
             </div>
             
             <div className="flex flex-col items-center flex-[2] z-10 w-full md:w-auto">
                <div className="w-full h-px bg-border border-dashed relative">
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#121212] border border-border rounded-full text-[11px] text-primary font-mono shadow-sm flex items-center gap-1.5">
                     <Settings size={12} className="animate-spin-slow" /> ETL Process
                   </div>
                </div>
             </div>

             <div className="flex flex-col gap-2 items-center flex-1 min-w-[100px] z-10">
                <div className="p-3 border-2 border-primary/40 bg-primary/10 rounded-xl relative shadow-[0_0_15px_rgba(0,163,224,0.15)]">
                  <Database size={24} className="text-primary" />
                </div>
                <span className="text-[10px] text-primary font-bold font-mono">Normalized DB</span>
             </div>

             <div className="flex flex-col items-center flex-[1.5] z-10 w-full md:w-auto">
                <div className="w-full h-px bg-border border-dashed relative">
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#121212] border border-border rounded-full text-[11px] text-accent-foreground font-mono shadow-sm">
                     REST API
                   </div>
                </div>
             </div>

             <div className="flex flex-col gap-2 items-center flex-1 min-w-[80px] z-10">
                <div className="w-12 h-10 border-2 border-accent-foreground/50 bg-accent-foreground/10 rounded-md overflow-hidden flex flex-col gap-1 p-1">
                   <div className="w-full h-2 bg-accent-foreground/40 rounded-sm"></div>
                   <div className="w-full flex-1 bg-accent-foreground/20 rounded-sm"></div>
                </div>
                <span className="text-[10px] text-accent-foreground font-mono">React UI</span>
             </div>
          </div>
        )
      },
      {
        subtitle: "Contratos de API (REST/GraphQL)",
        text: "Define cómo se van a comunicar las partes de tu sistema. Para cada funcionalidad, tu frontend debe saber:\n• El Endpoint: ¿A qué URL llamo?\n• El Request: ¿Qué datos debo mandar (ej. ID de usuario)?\n• El Response: ¿Qué estructura me va a devolver (JSON)?\n• El Error: ¿Qué pasa si falla (404, 500)?"
      },
      {
        subtitle: "Latencia y Feedback Visual",
        text: "En tus tesis o proyectos reales, las consultas a bases de datos toman tiempo. Intenta usar estrategias como 'Optimistic Updates' (actuar como si todo hubiera funcionado) mientras el servidor responde, así tu proyecto se siente instantáneo y moderno."
      }
    ],
    cards: [
      { id: 1, title: 'Pipeline ETL', desc: 'Extraer, Transformar, Cargar. Asume que la data original viene mal. Limpia outliers e inconsistencias.' },
      { id: 2, title: 'Desempeño y Caché', desc: 'Protege las peticiones repetitivas para no colapsar ni encarecer el backend analítico.' }
    ],
    resources: [
      { title: "RESTful API Design", desc: "Nombrado y métodos estándar." },
      { title: "React Query", desc: "Librería para manejo de estados de peticiones y caché." }
    ],
    prompt: (
      <>
        <span className="text-primary font-bold">Actúa como:</span> Data Engineer y Arquitecto Backend.<br/><br/>
        <span className="text-accent-foreground font-bold">Contexto:</span> Tengo estas fuentes: [lista orígenes]. Quiero un pipeline ETL para estimación analítica.<br/><br/>
        <span className="text-[#98c379] font-bold">Define Arquitectura:</span><br/>
        - Esquema de colecciones/tablas.<br/>
        - Reglas de limpieza y manejo de nulos obligatorias.<br/>
        - Índices para velocidad.<br/>
        - Estrategia de trazabilidad y calidad del dato.<br/><br/>
        <span className="text-[#e5c07b] font-bold">Formato:</span> Documento markdown con diagrama Mermaid JS.
      </>
    )
  },
  'prompts': {
    title: 'Modelado y Prompts para Estudiantes',
    description: 'Colección de instrucciones para que saques el mayor provecho de la IA en tus proyectos y consigas evaluaciones objetivas.',
    theory: [
      {
        subtitle: "Ingeniería de Prompts para Arquitectos",
        text: "No limites la IA a generar solo interfaz de código. Úsala como tu asesor de tesis. Dale el contexto completo de tu proyecto y pídele que identifique riesgos de seguridad o que evalúe si tu modelo de datos es escalable antes de que comiences a programar."
      },
      {
        subtitle: "Razonamiento en Cadena (Chain of Thought)",
        text: "Para tareas difíciles de tu proyecto, pídele a la IA que piense 'paso a paso'. Primero que te haga un análisis de riesgos, luego la estructura y por último el código. Este paso a paso evitará que la IA alucine y te dé datos falsos o código que no funciona.",
        diagram: (
          <div className="mt-5 p-5 border border-border bg-[#050505] rounded-xl relative overflow-hidden">
             <div className="absolute right-0 top-0 w-64 h-64 bg-accent-foreground/5 rounded-full blur-[50px] pointer-events-none"></div>
             <div className="flex flex-col md:flex-row gap-5 relative z-10">
                <div className="flex-1 p-4 border border-dashed border-border rounded-xl bg-card/60 flex flex-col gap-3">
                   <div className="flex items-center gap-2">
                     <span className="flex items-center justify-center w-5 h-5 rounded-full bg-muted text-[10px] font-bold">1</span>
                     <span className="text-[11px] text-muted-foreground font-mono">Restricciones</span>
                   </div>
                   <div className="space-y-1.5 opacity-60">
                     <div className="w-full h-1.5 bg-muted rounded-full"></div>
                     <div className="w-3/4 h-1.5 bg-muted rounded-full"></div>
                   </div>
                </div>
                <div className="text-muted-foreground self-center hidden md:block opacity-50">→</div>
                <div className="flex-[1.5] p-4 border border-primary/30 rounded-xl bg-card flex flex-col gap-3 shadow-[0_4px_20px_rgba(0,163,224,0.05)] relative group">
                   <div className="absolute -top-2.5 -right-2.5 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-[12px] text-black font-bold shadow-sm">AI</div>
                   <div className="flex items-center gap-2">
                     <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/20 text-primary text-[10px] font-bold">2</span>
                     <span className="text-[11px] text-primary font-mono">Chain of Thought</span>
                   </div>
                   <div className="text-[10px] text-muted-foreground border-l-[3px] border-primary/20 pl-3 space-y-1">
                     <p className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-primary"></span> Analizando Data Sources</p>
                     <p className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-primary"></span> Evaluando Latencia y Riesgos</p>
                     <p className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-primary"></span> Diseñando Esquemas</p>
                   </div>
                </div>
                <div className="text-muted-foreground self-center hidden md:block opacity-50">→</div>
                <div className="flex-1 p-4 border border-accent-foreground/40 rounded-xl bg-accent-foreground/5 flex flex-col gap-3 shadow-[0_0_15px_rgba(229,192,123,0.05)_inset]">
                   <div className="flex items-center gap-2">
                     <span className="flex items-center justify-center w-5 h-5 rounded-full bg-accent-foreground/20 text-accent-foreground text-[10px] font-bold">3</span>
                     <span className="text-[11px] text-accent-foreground font-mono">Output Seguro</span>
                   </div>
                   <div className="w-full h-10 bg-black/60 border border-accent-foreground/20 rounded-lg flex items-center px-3 mt-1 relative overflow-hidden">
                     <div className="absolute left-0 top-0 h-full w-1 bg-accent-foreground/50"></div>
                     <span className="text-[10px] text-green-400 font-mono ml-2">{'<Component />'}</span>
                   </div>
                </div>
             </div>
          </div>
        )
      },
      {
        subtitle: "Evaluaciones y Barreras (Guardrails)",
        text: "Ningún resultado de IA debería presentarse al usuario final como verdad absoluta sin pasar por filtros. Implementa 'guardrails' o barreras: es decir, código condicional (`if/else`) que valide si lo que respondió la IA es matemáticamente posible antes de imprimirlo en pantalla."
      }
    ],
    cards: [
      { id: 1, title: 'Contexto Abundante', desc: 'No le des instrucciones genéricas. Siempre recuérdale su Rol, cuál es la Tarea exacta y qué NO debe hacer (Restricciones).' },
      { id: 2, title: 'La IA como tu Profesor (Red Team)', desc: 'Un gran truco: pídele a la IA que critique duramente la arquitectura que acabas de proponer, buscando todos sus puntos débiles.' }
    ],
    resources: [
      { title: "Prompt Engineering Guide", desc: "Recopilación de métodos de OpenAI y Anthropic." },
      { title: "OWASP Top 10 LLM", desc: "Guía de ciberseguridad para apps que usan IA." }
    ],
    prompt: (
      <>
        <span className="text-primary font-bold">Actúa como:</span> Machine Learning Engineer + Product Designer.<br/><br/>
        <span className="text-accent-foreground font-bold">Contexto:</span> Quiero integrar IA para [predicción/clasificación]. Mi riesgo principal es generar resultados irreales.<br/><br/>
        <span className="text-[#98c379] font-bold">Propón un Plan de Contención:</span><br/>
        1) Features base y variables requeridas.<br/>
        2) Baseline estadístico antes de IA.<br/>
        3) Métrica de evaluación cuantitativa.<br/>
        4) Cómo mostraremos la INCERTIDUMBRE en la vista gráfica.<br/>
        5) Guardrails rígidos para evitar desproporciones.
      </>
    )
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('teoria');
  const [activeNav, setActiveNav] = useState('estructura-proyecto');
  const [showSplash, setShowSplash] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(t);
  }, []);

  const currentContent = CONTENT_DATA[activeNav as keyof typeof CONTENT_DATA];

  if (showSplash) {
    return (
      <div className="fixed inset-0 z-50 flex bg-background items-center justify-center overflow-hidden">
        {/* Glowing Aura */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [0, 1.5, 1, 50],
             opacity: [0, 1, 1, 0]
          }}
          transition={{ 
            duration: 2,
            times: [0, 0.3, 0.7, 1],
            ease: "easeInOut"
          }}
          className="absolute w-32 h-32 rounded-full bg-primary/20 shadow-[0_0_100px_60px_rgba(0,163,224,0.6)]"
        />
        {/* Black Hole Core */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ 
            scale: [0, 1, 0.8, 0]
          }}
          transition={{ 
            duration: 1.8,
            times: [0, 0.3, 0.7, 1],
            ease: "easeInOut"
          }}
          className="absolute w-24 h-24 rounded-full bg-black z-10 shadow-[inset_0_0_20px_rgba(0,0,0,1)]"
        />
         {/* Accretion Disk / Event Horizon Ring */}
        <motion.div
           initial={{ scale: 0, opacity: 0, rotateX: 70, rotateZ: 0 }}
           animate={{ 
             scale: [0, 1.2, 0.6, 20],
             opacity: [0, 1, 1, 0],
             rotateZ: [0, 180, 540, 1080]
           }}
           transition={{ 
            duration: 2,
            times: [0, 0.3, 0.7, 1],
            ease: "easeIn"
          }}
          className="absolute w-48 h-48 rounded-full border-t-4 border-l-2 border-primary/80 z-20"
        />
        
        {/* Typographical Flash */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0, 1, 0], scale: [0.8, 1, 1.5] }}
          transition={{
            duration: 2,
            times: [0, 0.4, 0.8],
            ease: "easeInOut"
          }}
          className="absolute z-30 text-3xl font-bold font-mono tracking-widest text-[#e3e3e3] drop-shadow-lg text-centermix-blend-overlay"
        >
          IA<span className="text-primary">STUDIO</span>
        </motion.h1>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="flex h-screen w-full bg-background text-foreground overflow-hidden font-sans selection:bg-[#00A3E0]/30 selection:text-white">
        
        {/* Mobile Backdrop */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* LEFT SIDEBAR - NAVIGATION */}
        <aside className={`fixed md:relative inset-y-0 left-0 z-50 w-[220px] flex-shrink-0 border-r border-border bg-card flex flex-col shadow-[4px_0_24px_-10px_rgba(0,0,0,0.5)] md:shadow-none transition-transform duration-300 md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          {/* Logo / Header */}
          <div className="h-[68px] flex items-center justify-between px-6 border-b border-border">
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-[4px] bg-[#facc15]"></div>
              <span className="font-bold tracking-[-0.02em] text-[15px] text-white">Uniandes IAStudio</span>
            </div>
            {/* Close button for mobile */}
            <button className="md:hidden text-muted-foreground hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
              ✕
            </button>
          </div>

          <ScrollArea className="h-full min-h-0 py-5">
            <nav className="flex flex-col">
              {NAV_ITEMS.map(item => (
                <NavItem 
                  key={item.id} 
                  icon={item.icon} 
                  label={item.label} 
                  isActive={activeNav === item.id} 
                  onClick={() => {
                    setActiveNav(item.id);
                    setIsMobileMenuOpen(false); // Close menu on navigation
                  }}
                />
              ))}
            </nav>
          </ScrollArea>

          <div className="border-t border-border mt-auto flex flex-col py-5">
            <NavItem icon={<Settings size={16} />} label="Ajustes" />
            <NavItem icon={<HelpCircle size={16} />} label="Documentación" />
          </div>
        </aside>

        {/* CENTER COLUMN - PLAYGROUND */}
        <main className="flex-1 flex flex-col min-w-0 bg-background relative overflow-hidden">
          {/* Topbar */}
          <header className="h-[68px] flex flex-shrink-0 items-center justify-between px-4 md:px-6 border-b border-border bg-background">
            <div className="flex items-center gap-3">
              <Menu size={20} className="md:hidden text-muted-foreground cursor-pointer hover:text-white transition-colors" onClick={() => setIsMobileMenuOpen(true)} />
              <div className="text-[10px] md:text-[11px] font-mono text-[#71717a] uppercase tracking-[0.05em] truncate max-w-[120px] md:max-w-none">
                CURSO_IASTUDIO / {activeNav.toUpperCase().replace('-', '_')}
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-accent-foreground text-muted-foreground" />
                    }
                  >
                    <HelpCircle size={18} />
                  </TooltipTrigger>
                  <TooltipContent>Documentación del módulo</TooltipContent>
                </Tooltip>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_15px_var(--color-primary)]">
                  <Rocket className="md:mr-1.5 w-4 h-4" /> <span className="hidden md:inline">Generar con IA</span>
                </Button>
              </div>
              <div className="hidden md:flex gap-2 pl-4 border-l border-border">
                <div className="w-2 h-2 rounded-full bg-destructive"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
              </div>
            </div>
          </header>

          <div className="flex-1 flex flex-col overflow-hidden">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col h-full">
              <div className="px-4 pt-2 border-b border-border bg-background">
                <TabsList className="bg-transparent border-b-0 h-9 p-0 space-x-6">
                  <TabsTrigger 
                    value="teoria" 
                    className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 pb-2 pt-1 font-medium transition-none"
                  >
                    Cuaderno (Teoría)
                  </TabsTrigger>
                  <TabsTrigger 
                    value="codigo" 
                    className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-accent-foreground data-[state=active]:text-accent-foreground rounded-none px-0 pb-2 pt-1 font-medium transition-none gap-2"
                  >
                    <Rocket size={16} /> Prompts de IA
                  </TabsTrigger>
                </TabsList>
              </div>

              <ScrollArea className="h-full min-h-0 bg-background" data-slot="main-scroll-area">
                <div className="p-6 md:p-10 max-w-4xl mx-auto">
                  <TabsContent value="teoria" className="m-0 outline-none">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`teoria-${activeNav}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-8"
                      >
                        <div className="border border-border rounded-lg p-6 bg-white/[0.01]">
                          <h1 className="text-3xl font-semibold text-white mb-3">
                            {currentContent.title}
                          </h1>
                          <p className="text-[#a1a1aa] leading-relaxed text-base max-w-3xl">
                            {currentContent.description}
                          </p>
                        </div>

                        {/* Teoría y explicaciones modulares */}
                        <div className="space-y-8">
                           {currentContent.theory.map((item, i) => (
                             <motion.div 
                               initial={{ opacity: 0, x: -10 }}
                               animate={{ opacity: 1, x: 0 }}
                               transition={{ delay: i * 0.1, duration: 0.3 }}
                               key={i} 
                               className="pl-6 border-l-[3px] border-border relative pb-2"
                             >
                               <div className="absolute w-3 h-3 rounded-full bg-border -left-[7.5px] top-1.5 ring-4 ring-background"></div>
                               <h3 className="text-[#e3e3e3] font-medium text-lg tracking-tight mb-3">{item.subtitle}</h3>
                               <p className="text-muted-foreground leading-relaxed text-[15px] whitespace-pre-line">{item.text}</p>
                               {/*@ts-ignore*/}
                               {item.diagram && item.diagram}
                             </motion.div>
                           ))}
                        </div>

                        <Separator className="bg-border/50" />

                        <div className="grid gap-6">
                          <h2 className="text-xl font-medium text-[#e3e3e3]">Insights Prácticos</h2>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {currentContent.cards.map((card, i) => (
                              <motion.div 
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 + (i * 0.1) }}
                                key={card.id}
                              >
                                <Card className="bg-card border-border/50 hover:bg-card/80 transition-colors h-full">
                                  <CardHeader className="pb-3">
                                    <CardTitle className="text-sm font-medium text-primary flex items-center gap-2">
                                      <LayoutTemplate size={16} /> {card.title}
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <p className="text-sm text-muted-foreground line-clamp-4">{card.desc}</p>
                                  </CardContent>
                                </Card>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </TabsContent>

                  <TabsContent value="codigo" className="m-0 outline-none flex flex-col">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`codigo-${activeNav}`}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1 rounded-xl border border-border bg-[#050505] overflow-hidden flex flex-col shadow-lg"
                      >
                        <div className="h-9 bg-[#0b0b0b] border-b border-border flex items-center px-4 justify-between">
                          <div className="flex items-center gap-2">
                            <div className="flex gap-1.5">
                              <div className="w-3 h-3 rounded-full bg-destructive/80"></div>
                              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                            </div>
                            <span className="text-xs font-mono text-muted-foreground ml-3">prompt_ejemplo.txt</span>
                          </div>
                        </div>
                        <div className="p-5 overflow-auto flex-1">
                          <div className="font-mono text-[14px] leading-relaxed text-[#c9c9c9] whitespace-pre-wrap">
                            {currentContent.prompt}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </TabsContent>
                </div>
              </ScrollArea>
            </Tabs>
          </div>
        </main>

        {/* RIGHT SIDEBAR - RESOURCES & PREVIEW */}
        <aside className="w-[300px] flex-shrink-0 border-l border-border bg-card hidden lg:flex flex-col">
          <div className="p-4 text-[11px] font-semibold uppercase text-[#71717a] tracking-[0.1em] border-b border-border">
            Análisis Visual
          </div>
          
          <ScrollArea className="h-full min-h-0" data-slot="aside-scroll-area">
            <div className="flex flex-col min-h-full">
              {/* Preview Block */}
              <div className="p-5 border-b border-border/80 bg-background/30">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5 mb-4">
                  <Monitor size={14} /> Esquema Visual
                </h3>
                <div className="p-1">
                  <AnimatePresence mode="wait">
                     <motion.div
                       key={activeNav}
                       initial={{ opacity: 0, y: 5 }}
                       animate={{ opacity: 1, y: 0 }}
                       exit={{ opacity: 0, y: -5 }}
                       transition={{ duration: 0.2 }}
                     >
                       <RightSidebarVisual activeNav={activeNav} />
                     </motion.div>
                   </AnimatePresence>
                </div>
              </div>

              {/* Dynamic Documentation Block */}
              <div className="p-4 text-[11px] font-semibold uppercase text-[#71717a] tracking-[0.1em] border-b border-border bg-background/80">
                Librerías & Referencias
              </div>
              <div className="flex flex-col">
                {currentContent.resources.map((res, i) => (
                  <a key={i} href="#" className="p-4 border-b border-border/60 hover:bg-white/[0.02] transition-colors cursor-pointer group block">
                    <p className="text-[#e3e3e3] text-[13px] font-medium group-hover:text-primary transition-colors flex items-center gap-1.5 mb-1">
                       <BookOpen size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
                       {res.title}
                       <LinkIcon size={12} className="opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                    </p>
                    <p className="text-[12px] text-muted-foreground leading-relaxed pl-5">{res.desc}</p>
                  </a>
                ))}
              </div>

              {/* Quick Info Fixed */}
              <div className="p-5 mt-auto">
                <div className="rounded-lg bg-primary/5 border border-primary/20 p-4 flex gap-3 shadow-sm">
                  <Info size={16} className="text-primary mt-[2px] shrink-0" />
                  <div className="text-[13px] text-muted-foreground leading-relaxed">
                    <span className="text-primary font-medium block mb-1 text-sm">Tip Uniandes</span>
                    Los estudiantes deben saber que la IA los asiste, ¡no los reemplaza! Enséñales a dudar y validar bajo estándares rigurosos.
                  </div>
                </div>
              </div>
              
              <div className="py-5 opacity-30 text-center">
                <p className="text-[9px] font-mono text-white">UNIVERSIDAD DE LOS ANDES<br />FACULTAD DE INGENIERÍA</p>
              </div>

            </div>
          </ScrollArea>
        </aside>
      </div>
    </TooltipProvider>
  );
}

interface NavItemProps {
  key?: string | number;
  icon: ReactNode;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

// Helper Component for Navigation Items
function NavItem({ icon, label, isActive = false, onClick }: NavItemProps) {
  return (
    <div 
      onClick={onClick}
      className={`px-6 py-2.5 flex items-center gap-3 cursor-pointer transition-all w-full text-[13px] ${
        isActive 
          ? 'text-primary bg-primary/5 border-r-2 border-primary' 
          : 'text-[#a1a1aa] hover:bg-white/5 hover:text-white border-r-2 border-transparent'
      }`}
    >
      {icon}
      {label}
    </div>
  );
}

const RightSidebarVisual = ({ activeNav }: { activeNav: string }) => {
  if (activeNav === 'estructura-proyecto') {
    return (
      <div className="flex flex-col gap-2 p-1 text-xs font-mono">
        <div className="p-2 border border-border rounded bg-background flex justify-between items-center"><span className="text-muted-foreground">01</span><span>Problema & Solución</span></div>
        <div className="p-2 border border-border rounded bg-background flex justify-between items-center"><span className="text-muted-foreground">02</span><span>Arquitectura Global</span></div>
        <div className="p-2 border border-border rounded bg-background flex justify-between items-center"><span className="text-muted-foreground">03</span><span>Pipeline de Datos</span></div>
        <div className="p-2 border border-primary/50 rounded bg-primary/10 text-primary flex justify-between items-center shadow-[0_0_10px_var(--color-primary)]"><span>04</span><span className="font-bold">IA Aplicada</span></div>
        <div className="w-px h-4 bg-border mx-auto"></div>
        <div className="p-2 border border-border rounded bg-background text-center text-muted-foreground">Resultados & UX</div>
      </div>
    );
  }
  if (activeNav === 'arquitectura') {
    return (
      <div className="flex flex-col gap-2">
        <div className="h-[150px] border border-dashed border-[#3f3f46] rounded-md flex flex-col items-center justify-center gap-2.5 bg-background font-mono text-[9px] relative overflow-hidden">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,163,224,0.05)_0,transparent_100%)]"></div>
           <div className="px-2.5 py-1 border border-primary text-primary rounded z-10 w-[80%] text-center">UI_FRONTEND</div>
           <div className="h-4 w-[1px] bg-primary/50 relative z-10">
             <div className="w-1.5 h-1.5 bg-primary rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping"></div>
           </div>
           <div className="px-2.5 py-1 border border-accent-foreground text-accent-foreground rounded z-10 w-[80%] text-center bg-card">API_GATEWAY</div>
           <div className="h-4 w-[1px] bg-accent-foreground/50 z-10"></div>
           <div className="flex gap-2 w-[90%] justify-center z-10">
             <div className="flex-1 px-1 py-1 border border-muted-foreground text-muted-foreground rounded text-center bg-card">DB_STORE</div>
             <div className="flex-1 px-1 py-1 border border-green-500 text-green-500 rounded text-center bg-card">AI_MODEL</div>
           </div>
        </div>
      </div>
    );
  }
  if (activeNav === 'principios-ui') {
    return (
       <div className="flex flex-col gap-4">
         <div className="border border-border rounded p-3 bg-card relative overflow-hidden shadow-sm">
           <div className="absolute top-0 right-0 py-0.5 px-2 bg-green-500/20 text-green-500 text-[9px] font-bold rounded-bl">PROPER UX</div>
           <div className="h-2 w-1/2 bg-muted rounded mb-3 mt-2"></div>
           <div className="flex items-center gap-2 border border-border bg-background p-2 rounded">
             <div className="w-3.5 h-3.5 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
             <span className="text-[10px] text-muted-foreground font-mono">Fetching model response...</span>
           </div>
         </div>
         <div className="border border-red-500/30 rounded p-3 bg-[#1a0f0f] relative shadow-sm">
           <div className="absolute top-0 right-0 py-0.5 px-2 bg-red-500/20 text-red-500 text-[9px] font-bold rounded-bl">BAD UX</div>
           <div className="h-2 w-3/4 bg-red-500/30 rounded mb-2 mt-2"></div>
           <div className="h-2 w-1/2 bg-red-500/30 rounded"></div>
           <div className="text-[9px] text-red-400 mt-3 font-mono opacity-80 border-t border-red-500/20 pt-2">Error: Trazabilidad nula. <br/>Dato inferido disfrazado de real.</div>
         </div>
       </div>
    );
  }
  if (activeNav === 'pantallas-clave') {
    return (
       <div className="flex flex-col items-center justify-center w-full">
          <div className="w-full flex flex-col gap-2 font-mono text-[9px] relative">
             <div className="p-2 border border-border rounded bg-card flex flex-col items-center relative z-10 shadow-sm">
                <span className="text-muted-foreground mb-1">1. Wireframing (Esquemas)</span>
                <div className="w-3/4 h-6 border border-dashed border-muted-foreground/50 rounded flex justify-between p-1 opacity-50">
                   <div className="w-1/3 h-full bg-muted-foreground/20"></div>
                   <div className="w-[60%] h-full bg-muted-foreground/20"></div>
                 </div>
             </div>
             
             <div className="flex justify-center -my-[5px] text-primary relative z-0">
               <div className="h-4 w-px bg-primary/50"></div>
             </div>

             <div className="p-2 border border-primary/40 rounded bg-primary/5 flex flex-col items-center relative z-10 shadow-[0_0_15px_var(--color-primary)_inset]">
                <span className="text-primary font-bold mb-1">2. IA Generación UI</span>
                <div className="bg-[#050505] border border-border rounded w-full h-8 flex items-center px-2">
                   <span className="text-[8px] text-green-400">{'<Sidebar>...'}</span>
                </div>
             </div>

             <div className="flex justify-center -my-[5px] text-accent-foreground relative z-0">
               <div className="h-4 w-px bg-accent-foreground/50"></div>
             </div>

             <div className="p-2 border border-accent-foreground/40 rounded bg-accent-foreground/5 flex flex-col items-center relative z-10">
                <span className="text-accent-foreground font-bold mb-1">3. Integración Lógica</span>
                <div className="text-xs">⚙️ API / Backend</div>
             </div>

             <div className="flex justify-center -my-[5px] text-yellow-500 relative z-0">
               <div className="h-4 w-px bg-yellow-500/50"></div>
             </div>

             <div className="p-2 border border-yellow-500/40 rounded bg-yellow-500/5 flex flex-col items-center relative z-10">
                <span className="text-yellow-500 font-bold mb-1 text-center">4. Refinamiento Iterativo</span>
                <div className="text-[8px] text-center opacity-80">(Antigravity / Claude Code)</div>
             </div>
             
             {/* Loop line */}
             <div className="absolute left-[-5px] top-[20%] bottom-[15%] w-3 border-l border-t border-b border-dashed border-yellow-500/50 rounded-l-md pointer-events-none z-0">
                 <div className="absolute top-[-3px] right-[-3px] w-1.5 h-1.5 bg-yellow-500 rotate-45"></div>
             </div>
          </div>
          <span className="text-[10px] font-mono mt-4 text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded">Ciclo de Flujo Iterativo AI</span>
       </div>
    );
  }

  // default / prompts
  return (
      <div className="flex flex-col gap-3 justify-center items-center h-[160px] bg-card border border-border rounded-lg shadow-inner relative overflow-hidden">
         <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:12px_12px]"></div>
         <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center relative z-10 shadow-[0_0_15px_var(--color-primary)]">
           <Terminal size={20} className="text-primary" />
         </div>
         <div className="text-center font-mono text-[10px] text-muted-foreground relative z-10">
           Sistema de Asistencia<br />
           <span className="text-green-500 mt-1 inline-block bg-green-500/10 px-2 py-0.5 rounded font-bold">READY FOR PROMPT O1</span>
         </div>
         <div className="w-[60%] h-1 bg-muted rounded-full overflow-hidden mt-2 relative z-10">
           <div className="w-1/3 h-full bg-primary animate-pulse"></div>
         </div>
      </div>
  );
};

