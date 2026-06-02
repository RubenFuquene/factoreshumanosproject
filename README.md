# Human Factors Lab (HF LAB)

Landing page y laboratorio experimental enfocado en factores humanos, experiencia de usuario y accesibilidad.

---

# Stack Tecnológico

- React
- Vite
- TypeScript
- Docker
- Docker Compose

---

# Prerrequisitos

Instalar:

- Node.js 20+
- npm 10+
- Docker
- Docker Compose

Verificar instalación:

```bash
node -v
npm -v
docker -v
docker compose version
```

---

# Instalación Local

Clonar repositorio:

```bash
git clone https://github.com/RubenFuquene/factoreshumanosproject.git

cd factoreshumanosproject
```

Instalar dependencias:

```bash
npm install
```

Ejecutar:

```bash
npm run dev
```

Aplicación disponible en:

```text
http://localhost:5173
```

---

# Desarrollo con Docker

Levantar ambiente de desarrollo:

```bash
docker compose up --build
```

Abrir:

```text
http://localhost:5173
```

Detener:

```bash
docker compose down
```

---

# Producción Docker

Construir imagen:

```bash
docker compose --profile prod up --build
```

Abrir:

```text
http://localhost:8080
```

---

# Estructura del Proyecto

```text
src/
├── components/
├── layouts/
├── pages/
├── hooks/
├── services/
├── styles/
├── assets/
├── routes/
├── types/
```

---

# Scripts Disponibles

```bash
npm run dev
```

Inicia entorno local.

```bash
npm run build
```

Genera build de producción.

```bash
npm run preview
```

Previsualiza build local.

```bash
npm run lint
```

Ejecuta validaciones.

---

# Convención de Commits

Ejemplos:

```text
feat: add navbar component
refactor: migrate hero section
fix: docker dev environment
docs: update readme
```
