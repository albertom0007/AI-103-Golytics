# Golytics

Proyecto de ejemplo para la asignatura AI-103: una pequeña aplicación con React + Vite que muestra partidos y equipos.

## Tecnologías

- React 19
- Vite
- Tailwind CSS

## Requisitos

- Node.js >= 18
- npm

## Instalación

1. Clonar el repositorio:

```bash
git clone <url-del-repositorio>
cd AI-103-Golytics
```

2. Instalar dependencias:

```bash
npm install
```

## Desarrollo

Iniciar servidor de desarrollo:

```bash
npm run dev
```

Abrir en el navegador la URL que muestre Vite (por defecto `http://localhost:5173`).

## Build y vista previa

Construir para producción:

```bash
npm run build
```

Previsualizar el build:

```bash
npm run preview
```

## Estructura relevante

- `index.html` — punto de entrada HTML
- `src/main.jsx` — arranque de la app
- `src/App.jsx` — componente principal
- `src/components/` — componentes React (Header, MatchList, MatchCard, MatchDetails, TeamSelector, StateViews)
- `src/data/` — datos locales de ejemplo (`matches.json`, `teams.json`)
- `src/utils/matchUtils.js` — utilidades relacionadas con partidos

## Notas

- Los scripts disponibles están definidos en `package.json`: `dev`, `build`, `preview`.
- Si desea que añada un archivo `README` en inglés, instrucciones de despliegue, o comandos de Docker, indíquelo.

---

Creado por el equipo de desarrollo.