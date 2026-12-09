# Guía de Colaboración — Trunk-Based Development (`Cafe_Legendario`)

Este documento define la estrategia de control de versiones para personas y agentes de IA que colaboren en **Café Legendario (Frontend)**.

## 1. Estrategia: Trunk-Based Development (TBD)

- **Rama principal (`main`)**: es la única rama de larga duración y debe permanecer **siempre desplegable** (verde en pruebas y build).
- **Commits pequeños y frecuentes**: cada cambio debe ser atómico, enfocado en una sola responsabilidad y verificable de forma independiente.
- **Ramas efímeras opcionales**: si una tarea requiere revisión previa, usa una rama corta (`feat/...`, `fix/...`, `docs/...`, `test/...`) con vida máxima de 24 horas y intégrala a `main` mediante squash o rebase limpio. Para cambios pequeños y verificados, trabaja directamente sobre `main` haciendo `git pull --rebase` antes de cada `push`.
- **Prohibido**: ramas paralelas de larga vida (`develop`, `release/*` persistentes) o commits masivos que mezclen múltiples funcionalidades.

## 2. Estructura de Commits (Conventional Commits)

Todo commit debe seguir el formato:

```text
<tipo>(<alcance opcional>): <descripción breve en imperativo>
```

### Tipos permitidos

| Tipo | Uso |
| :--- | :--- |
| `feat` | Nueva funcionalidad visible o de integración (ej. `feat(visits): connect visit counter to backend API`) |
| `fix` | Corrección de errores |
| `test` | Añadir o ajustar pruebas unitarias o de integración |
| `docs` | Cambios en documentación (`README.md`, `COLLABORATORS.md`, `.env.example`) |
| `refactor` | Reestructuración interna sin cambiar comportamiento |
| `chore` | Mantenimiento, configuración o dependencias |

### Reglas de autoría y formato

- **Sin co-authoring**: no agregues trailers `Co-authored-by:` ni atribución automática de agentes; los commits deben quedar únicamente con el usuario de Git del desarrollador (`git config user.name` / `user.email`).
- Usa inglés o español de forma consistente en el mensaje, en modo imperativo, sin punto final y en ≤ 72 caracteres en la primera línea.
- No mezcles archivos ajenos a tu cambio al hacer `git add`.

## 3. Verificación obligatoria antes de commitear

Antes de crear cada commit en `Cafe_Legendario`:

```bash
npm test
npm run build
```

Ambos comandos deben terminar con código `0`.
