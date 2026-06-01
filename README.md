# FILO — Navaja suiza del diseño

Caja de herramientas unificada para diseñadores: reúne en una sola app, con la misma estética y un flujo coherente, las microherramientas de **color, tipografía, CSS, artes finales (print), imagen, social, marca, utilidades dev e IA** que normalmente están dispersas en quince webs distintas.

El valor no es cada herramienta por separado, sino tres cosas:

1. **Unificación** — todo en un mismo sitio.
2. **Continuidad** — una biblioteca personal persistente para reutilizar paletas, escalas, tokens y cálculos entre proyectos.
3. **Flujo entre herramientas** — lo que generas en una pasa a otra.

> Herramienta personal. ~112 herramientas implementadas, instalable como PWA y con funcionamiento offline.

## Capturas de valor

- **Estética neutra** para que los colores del usuario sean los protagonistas. Tema claro (por defecto) y oscuro, con contraste WCAG verificado.
- **Copiar cualquier valor a un clic** y **command palette** (`Cmd/Ctrl + K`) para saltar a cualquier herramienta.
- **Biblioteca persistente** (paletas, gradientes, escalas, tokens) con exportar/importar JSON.
- **PWA**: instalable y offline.

## Módulos

Color · Tipografía · Maquetación / CSS · Print / Prepress · Imagen · Social & Marketing · Marca & Assets · Utilidades & Dev · IA integrada.

## Stack

- **React + Vite**
- **Tailwind CSS** con tokens **OKLCH** (claro/oscuro)
- **Zustand** (estado), **localStorage** (biblioteca)
- **culori** (color), **qrcode** (QR)
- **vite-plugin-pwa** (offline + instalable)
- Carga diferida por herramienta (code-splitting)

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de producción en dist/
npm run preview  # sirve el build
```

## Módulo de IA

Las herramientas de IA (paleta desde una idea, copy, naming, pares tipográficos, alt-text, auditoría y crítica de diseño) llaman a la **API de mensajes de Claude (Anthropic) directamente desde el navegador**.

- Añade tu **API key** en **Ajustes**. Se guarda **solo en el `localStorage` de tu navegador** y se envía únicamente a `api.anthropic.com`.
- **La clave nunca se guarda en este repositorio.** No la subas a control de versiones.
- Modelo por defecto: `claude-haiku-4-5`. Puedes cambiarlo (p. ej. `claude-sonnet-4-6`) en Ajustes.

## Documentación de diseño

- [`PRODUCT.md`](PRODUCT.md) — estrategia, usuarios, principios.
- [`DESIGN.md`](DESIGN.md) — sistema visual (tokens, tipografía, componentes).
- [`FILO-especificacion-funcional.md`](FILO-especificacion-funcional.md) — especificación funcional completa.

---

Hecho con Claude Code.
