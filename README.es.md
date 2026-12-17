# ARA 1193 · Apoyo de Relaciones Saludables

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1193 Apoyo de Relaciones Saludables](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1193" width="96" align="left">

**Cuida tu jardín de apoyo — quién escucha, quién ayuda, a quién
llamas a las 3 de la mañana, y qué bancales están vacíos. Calculado
localmente, en privado.**

ARA 1193 organiza tu red de apoyo como un jardín con cinco
bancales, uno por rol: **escuchar**, **ayuda práctica**, **consejo**,
**compañía** y **emergencia**. Describe a las personas de tu vida —
los roles que cada una puede ocupar, qué tan disponible parece
(0–5) y cuántos días hace que hablaron — y devuelve la cobertura
por rol (0–100), bancales vacíos o ralos (huecos), contactos
vencidos ordenados por el tiempo sin regar cada lazo, y un índice
de cobertura único. Todo funciona en tu máquina: sin cuenta, sin
telemetría, sin red externa, cero dependencias (solo la biblioteca
estándar de Node 22+).

<br clear="left">

![Página del jardín de apoyo con los cinco bancales](assets/print.png)

## Alcance honesto — lee esto primero

Esto es un **organizador de red de apoyo, no es terapia**. No
sustituye a un profesional cualificado ni a los servicios de
emergencia, y no juzga si una relación es saludable — solo cuenta
los roles, la disponibilidad y la recencia que *tú* describes. En
situaciones de violencia, abuso o riesgo, busca ayuda profesional
y servicios locales de apoyo o emergencia; no dependas de esta
herramienta.

## Qué hace

- **Cobertura por rol (0–100)** — las dos personas más disponibles
  sostienen cada bancal (la mejor cuenta entera, el respaldo cuenta
  la mitad), así que una persona sola llega como máximo a dos
  tercios: el bancal quiere respaldo. Estado por bancal:
  floreciendo / creciendo / ralo / vacío.
- **Decaimiento por recencia** — un lazo sin riego durante meses
  cuenta menos: peso total hasta 14 días, luego escalones suaves
  (0,85 / 0,65 / 0,45 / 0,30). Disponibilidad sin contacto es
  semilla, no planta.
- **Huecos** — roles con bancal vacío o ralo, y un aviso cuando un
  rol depende de una sola persona (punto único de falla).
- **Contactos vencidos** — quien pasó de 30 días sin contacto,
  ordenado del más vencido al menos, con urgencia (empezando a
  secarse / vencido / muy vencido).
- **Índice de cobertura** — la media de los cinco bancales, con el
  bancal más fuerte y el más débil nombrados y próximos pasos
  concretos.
- **Página del jardín trilingüe** — interfaz completa en inglés
  (por defecto), portugués y español, selector EN/PT/ES visible,
  preferencia guardada en `localStorage`. Añade o quita personas
  directamente en los bancales y el jardín recalcula al instante
  mediante la API local.

![Cobertura por rol, generada por el propio agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

```console
$ ./bin/ara1193 demo --lang es
ARA 1193 Apoyo de Relaciones Saludables — demo (personas ficticias) (2026-12-17)
Personas: 8 · roles cubiertos: 4/5 · Índice de cobertura: 55.93/100

Bancales (cobertura por rol):
  listen     cobertura     84  strong  Maya, Ana, June
  practical  cobertura  70.33  strong  Leo, Ravi, Priya
  advice     cobertura  38.67  thin    Ana, Tom
  company    cobertura  86.67  strong  Maya, Sam, Ravi
  emergency  cobertura      0  gap     —

Huecos por cuidar: advice, emergency
Contactos vencidos: 3
  [high] Tom — 95 días desde el contacto (advice)
  [medium] Priya — 65 días desde el contacto (practical)
  [low] Ana — 40 días desde el contacto (advice, listen)
```

El jardín de la demo tiene el bancal de emergencia vacío a
propósito: la detección de huecos y la lista de contactos vencidos
tienen algo honesto que mostrar. Los informes también hablan inglés
y portugués: `./bin/ara1193 demo --lang pt`.

Analiza tu propia red desde un JSON (mira `exemplo/rede.json`):

```console
$ ./bin/ara1193 analyze exemplo/rede.json --lang es
$ ./bin/ara1193 analyze mi-red.json --json
```

Entrada: un arreglo de personas, o `{"people":[...]}` (los
envoltorios `personas`/`pessoas` también funcionan). Cada persona:
`name`, `roles` (subconjunto de `listen` / `practical` / `advice` /
`company` / `emergency` — nombres en español y portugués como
`escuchar`, `práctico`, `compañía` se aceptan), `availability`
(0–5), `daysSinceContact` (≥ 0). Los campos `disponibilidad` y
`diasDesdeContacto` también se aceptan.

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript). Sin paso
de instalación.

```console
$ ./bin/ara1193 --version
$ ./bin/ara1193 demo --lang es
$ ./bin/ara1193 serve        # jardín en http://127.0.0.1:11930/
$ make test                  # node --test tests/*.test.ts
$ make check                 # pruebas + diff del gráfico determinístico + demo + ejemplo
```

## API local (solo 127.0.0.1:11930)

| Ruta | Qué |
|---|---|
| `GET /` | Página del jardín trilingüe (EN por defecto, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1193","porta":11930}` |
| `GET /api/demo` | El análisis de la demo ficticia en JSON |
| `POST /api/analyze` | Analiza `{"people":[...]}` (también `/api/analizar`, `/api/analisar`) |

El servidor escucha solo en `127.0.0.1:11930`. Tu red — nombres,
roles, disponibilidad — nunca sale de la máquina; no hay cuenta,
ni telemetría, ni petición externa de ningún tipo.

## Pruebas

```console
$ make test
```

Las pruebas del núcleo cubren la matemática de cobertura, el techo
de dos tercios para una persona sola, el decaimiento por recencia,
huecos, alias PT/ES, validación y el gráfico determinístico; las
del servidor cubren el contrato de health, demo, análisis y rutas
de error; las de i18n garantizan claves idénticas en los
diccionarios EN/PT/ES, el selector + `localStorage` + inglés por
defecto, la advertencia en los tres idiomas y los tres README
enlazados.

## Privacidad y límites

- Local y privado por diseño: solo biblioteca estándar, cero
  dependencias, servidor solo en loopback.
- Los números son tan honestos como lo que escribes. La
  disponibilidad es tu percepción, no una medida del cuidado de
  nadie.
- No evalúa la calidad de una relación, no diagnostica nada y no
  sustituye la terapia, a un profesional cualificado ni a los
  servicios de emergencia. En violencia, abuso o riesgo, busca
  ayuda profesional y servicios locales.

## Licencia

MIT © 2026 allyxzs. Mira [LICENSE](LICENSE).
