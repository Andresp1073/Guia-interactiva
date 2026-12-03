# Guía interactiva de autorregulación académica

Infografía web interactiva para acompañar el proceso de autorregulación académica en tres fases: planificación, ejecución/monitoreo y autoevaluación. La guía presenta una sección a la vez y permite avanzar con botones de anterior/siguiente, evitando que el lector se pierda entre secciones.

## Características

- Recorrido guiado por fases: portada, menú, planificación, ejecución, autoevaluación, uso crítico de IA y cierre.
- Navegación con botones de sección anterior, siguiente, menú principal y progreso del recorrido.
- Objetivos SMART con diagnóstico, matriz de planificación y checklist persistente.
- Laboratorio aplicado sobre el artículo de Castrillón, Sarache y Ruiz-Herrera (2020).
- Técnicas de estudio: lectura crítica, apuntes Cornell, paráfrasis y resumen analítico.
- Mini-quiz con retroalimentación y datos clave para responderlo.
- Sección de transparencia sobre el uso de IA, prompts y ajustes realizados por el equipo.
- Avances, checklists y respuestas del quiz guardados en `localStorage`.
- Diseño responsive para escritorio y móvil.

## Tecnologías

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- ESLint

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y uso

```bash
git clone https://github.com/Andresp1073/Guia-interactiva.git
cd Guia-interactiva
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Verifica TypeScript y genera la versión de producción en `dist/`. |
| `npm run preview` | Previsualiza la build de producción. |
| `npm run lint` | Ejecuta ESLint. |

## Estructura del proyecto

```text
src/
  components/   Componentes de la interfaz y secciones de la guía
  data/         Contenido académico, objetivos, quiz y checklists
  hooks/        Hook de persistencia con localStorage
  App.tsx       Control de la vista activa y navegación entre secciones
  main.tsx      Punto de entrada
```

## Fuente principal

Castrillón, O. D., Sarache, W., & Ruiz-Herrera, S. (2020). Predicción del rendimiento académico por medio de técnicas de inteligencia artificial. *Formación Universitaria, 13*(1), 93–102. http://dx.doi.org/10.4067/S0718-50062020000100093

## Despliegue

El proyecto genera archivos estáticos con `npm run build`. La carpeta `dist/` puede publicarse en Vercel, Netlify o GitHub Pages. El archivo `vercel.json` incluye la reescritura necesaria para aplicaciones de una sola página.
