# Rimac · Cotizador de Seguro Salud Flexible

SPA del reto técnico de Rimac: el usuario ingresa documento + celular,
acepta las políticas, elige si la cotización es para él o para alguien más
(en cuyo caso aplica 5% de descuento), selecciona un plan filtrado por su edad
y obtiene un resumen final. El estado del flujo persiste en `localStorage` y
sobrevive a un refresh en cualquier paso.

> **Live demo:** https://rimac-nuevo-reto.vercel.app/
> **Repo:** https://github.com/FreddyCarrillo/rimac-nuevo-reto

---

## Stack

| Capa            | Tecnología                                                |
| --------------- | --------------------------------------------------------- |
| Build           | **Vite 8**                                                |
| Framework       | **React 19** + **TypeScript** (strict + `noUncheckedIndexedAccess`) |
| Estilos         | **Tailwind CSS v4** con design tokens en `@theme`         |
| Ruteo           | **React Router 7**                                        |
| Estado global   | **Context API + useReducer** + persistencia en `localStorage` |
| Tests           | **Vitest** + **React Testing Library** + `jest-dom`       |
| Lint / Format   | ESLint flat config + Prettier (+ `prettier-plugin-tailwindcss`) |
| Package manager | **pnpm** (declarado en `packageManager`)                  |

Features de **React 19** usadas:

- `useActionState` + `useFormStatus` para el formulario del Home (`Cotizando…` y estado de error sin `useState` extra).
- `ref` como prop normal en todos los componentes UI reutilizables (sin `forwardRef`).
- `use(Context)` en lugar de `useContext` para consumir el `QuoteContext`.

---

## Requisitos

- **Node ≥ 20** (recomendado 22, ver `.nvmrc`)
- **pnpm ≥ 11**

```bash
corepack enable
corepack prepare pnpm@11.1.1 --activate
```

---

## Instalación y desarrollo

```bash
# clonar e instalar
git clone https://github.com/FreddyCarrillo/rimac-nuevo-reto.git
cd rimac-nuevo-reto
pnpm install

# dev server (http://localhost:5173)
pnpm dev

# build de producción a dist/
pnpm build

# preview del build
pnpm preview
```

### Variables de entorno

Opcionales. Copia `.env.example` a `.env.local` si quieres apuntar a otra API:

```bash
VITE_API_BASE_URL=https://rimac-front-end-challenge.netlify.app/api
```

---

## Scripts disponibles

| Comando                | Acción                                       |
| ---------------------- | -------------------------------------------- |
| `pnpm dev`             | Servidor de desarrollo con HMR               |
| `pnpm build`           | `tsc -b` + bundle de producción              |
| `pnpm preview`         | Sirve el `dist/` localmente                  |
| `pnpm lint`            | ESLint sobre todo el repo                    |
| `pnpm format`          | Formatea con Prettier                        |
| `pnpm format:check`    | Verifica formato sin escribir                |
| `pnpm test`            | Corre los tests una vez                      |
| `pnpm test:watch`      | Tests en modo watch                          |
| `pnpm test:coverage`   | Tests + reporte de cobertura (`coverage/`)   |

---

## Estructura del proyecto

```
src/
├── App.tsx                    # rutas (LandingLayout + WizardLayout)
├── main.tsx                   # bootstrap + BrowserRouter + QuoteProvider
├── index.css                  # @import "tailwindcss" + design tokens (@theme)
│
├── types/
│   └── quote.ts               # ApiUser, ApiPlan, QuoteForm, QuoteTarget, SelectedPlan, Quote
│
├── services/
│   ├── http.ts                # getJson<T>() + HttpError
│   └── quoteApi.ts            # fetchUser / fetchPlans
│
├── utils/
│   ├── cn.ts                  # className merger
│   ├── date.ts                # calculateAge(DD-MM-YYYY)
│   ├── discount.ts            # applyDiscount + OTHER_DISCOUNT_PERCENT
│   └── validation.ts          # validateQuoteForm / isQuoteFormValid
│
├── context/
│   ├── quoteContextValue.ts   # createContext + tipos
│   ├── QuoteContext.tsx       # <QuoteProvider> con persistencia
│   ├── quoteReducer.ts        # reducer puro (testeado)
│   └── quoteStorage.ts        # rimac:quote:v1 en localStorage
│
├── hooks/
│   ├── useQuote.ts            # use(QuoteContext)
│   ├── useAsync.ts            # fetch genérico con AbortController
│   └── usePlans.ts            # fetchPlans + filtro por edad
│
├── components/
│   ├── BackButton.tsx
│   ├── RadioCard.tsx
│   ├── Stepper.tsx
│   ├── icons/                 # iconos inline (sin URLs externas)
│   ├── layout/
│   │   ├── SiteHeader.tsx
│   │   ├── SiteFooter.tsx
│   │   └── PageShell.tsx
│   └── ui/                    # Button, Input, Select, Checkbox, Card, DocumentField
│
├── routes/
│   ├── LandingLayout.tsx      # shell del Home
│   ├── WizardLayout.tsx       # shell con Stepper (auto-activa el paso por URL)
│   └── RequireQuoteStart.tsx  # guard: redirige a / si no hay form/user
│
├── features/quote/
│   ├── Home/
│   │   ├── HomePage.tsx
│   │   ├── SubmitButton.tsx   # useFormStatus
│   │   └── HeroIllustration.tsx
│   ├── Plans/
│   │   ├── PlansPage.tsx
│   │   ├── TargetSelector.tsx
│   │   ├── PlansGrid.tsx
│   │   ├── PlanCard.tsx
│   │   └── planIcons.tsx
│   └── Summary/
│       └── SummaryPage.tsx
│
└── test/
    └── setup.ts               # registra jest-dom + limpia localStorage entre tests
```

---

## Tests

```bash
pnpm test
```

31 tests cubriendo:

- **`calculateAge`** — cumpleaños antes/después/exacto, año bisiesto, formatos inválidos, fechas imposibles (`31-02-1990`), fechas futuras.
- **`applyDiscount`** — `self` sin descuento, `other` con 5% (casos del Figma), redondeo a 2 decimales.
- **`validateQuoteForm`** — DNI/CE longitud por tipo, celular peruano (9 dígitos comenzando en 9), checkboxes obligatorios.
- **`quoteReducer`** — todas las transiciones, invariante de recomputar `finalPrice` al cambiar `target`, `RESET`, memoización en SET_TARGET idéntico.
- **`<PlanCard />`** (test de componente) — render del nombre/bullets/precio, precio tachado + descuento cuando `target=other`, badge "Plan recomendado", click → `onSelect(plan)`.

---

## Reglas de negocio implementadas

1. **Validaciones del Home**: documento solo dígitos con longitud por tipo (DNI = 8, CE = 9); celular = 9 dígitos comenzando con 9; ambos checkboxes obligatorios. Botón **"Cotiza aquí" deshabilitado** hasta que todo sea válido.
2. **Cálculo de edad** a partir de `birthDay` en formato `DD-MM-YYYY` que devuelve `user.json`.
3. **Filtro de planes**: solo se muestran los planes para los que `userAge ≤ plan.age` (la `age` del plan es la **edad máxima permitida**).
4. **Descuento del 5%** cuando el target es "Para alguien más" — confirmado leyendo los precios del Figma (`$39 → $37.05`, `$99 → $94.05`, `$49 → $46.55`).
5. **Persistencia**: form + user + target + selectedPlan se guardan en `localStorage` (`rimac:quote:v1`) y se rehidratan en el `useReducer` con un lazy initializer. La rehidratación pasa por `isQuote()` (type guard de schema) — si el JSON está corrupto o manipulado, se ignora y se vuelve al estado inicial.
6. **Guards de ruta**: el wizard exige form + user; el resumen además exige plan seleccionado. Sin esos requisitos, redirige.
7. **Invariante del reducer**: cambiar de target ("Para mí" → "Para alguien más") **recomputa automáticamente el `finalPrice`** del plan ya seleccionado para evitar desincronía precio↔target.

---

## Deploy

`vercel.json` ya define `buildCommand`, `outputDirectory`, framework Vite y los rewrites de SPA (sin ellos un F5 en `/planes` daría 404). Conectar el repo en vercel.com y desplegar — detecta el `packageManager` del `package.json` y usa pnpm automáticamente.

```bash
# alternativamente con Vercel CLI
vercel --prod
```

Para cualquier otro hosting estático:

```bash
pnpm build
# subir el contenido de dist/ + configurar fallback de SPA a /index.html
```

---

## Decisiones de arquitectura — TL;DR

- **Tailwind v4 sin config JS**: design tokens en `@theme` dentro de `index.css` → una sola fuente de verdad entre Figma y código.
- **Estado global con Context + useReducer**: flujo lineal de 4 pantallas, Redux/Zustand sería overkill. El reducer puro se testea como función, no requiere mount de React.
- **Feature-based folders** (`features/quote/{Home,Plans,Summary}`): cada paso del wizard vive aislado con sus componentes locales.
- **Layouts con `Outlet`** + Stepper que lee `useLocation()`: la navegación maneja el stepper sola, las páginas no se enteran.
- **Estado controlado + `useActionState`** en el Home: lo mejor de ambos mundos — validación live para gatear el botón y manejo asíncrono limpio para fetch + navegación.
- **Persistencia versionada con validación de schema** (`rimac:quote:v1`): permite romper compat cambiando el sufijo; la rehidratación valida tipos antes de aceptar el estado (defensa contra `localStorage` manipulado).
- **Code splitting por ruta** con `React.lazy` + `Suspense` dentro de cada layout — cada paso del wizard llega como chunk independiente para no inflar el bundle inicial. El header/footer no parpadean porque el `Suspense` envuelve solo el `<Outlet />`.
- **Assets locales** en `/public` (logo, íconos del TargetSelector y PlanCard) — evita depender de URLs del MCP de Figma que caducan en 7 días.
