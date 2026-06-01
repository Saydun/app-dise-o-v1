# Product

## Register

product

## Users

Profesional de diseño/marketing que trabaja a diario con branding e identidad visual, web, paid media, contenido social y artes finales para imprenta. Hoy salta entre 15 webs distintas (generadores de paleta, conversores, calculadoras de print, generadores de CSS) y quiere centralizar ese trabajo técnico recurrente en un solo lugar.

Contexto de uso: principalmente personal, en escritorio y móvil, a menudo en medio de un proyecto real con un cliente abierto. Necesita que sea **muy rápida**, que funcione **offline** y que no le obligue a iniciar sesión. El trabajo va por sprints: entra, resuelve una tarea concreta (saca una paleta, comprueba si una imagen imprime a 300 dpi, genera un `clamp()`), copia el resultado y sigue.

## Product Purpose

FILO es una caja de herramientas unificada para diseñadores. El valor no está en cada microherramienta por separado (existen mil), sino en tres cosas que las convierten en una sola app:

1. **Unificación**: todo en un mismo sitio, misma estética, mismo flujo.
2. **Continuidad**: una biblioteca personal persistente donde guardar y reutilizar paletas, escalas, snippets, tokens y cálculos entre proyectos.
3. **Flujo entre herramientas**: lo que generas en una herramienta pasa a otra sin copiar y pegar (una paleta → al verificador de contraste → al exportador de tokens).

El éxito se mide en fricción eliminada: el usuario deja de tener 15 pestañas abiertas y resuelve su trabajo técnico recurrente sin salir de FILO, reutilizando lo que ya creó.

## Brand Personality

**Neutra con carácter.** Tres palabras: *precisa, rápida, con criterio*.

La base visual es deliberadamente neutra para que los colores y resultados del usuario sean siempre los protagonistas, pero FILO no es anónima ni de plantilla: tiene una identidad propia reconocible que vive en el craft (un acento bien elegido, tipografía con intención, microdetalles y transiciones cuidadas), nunca en adornos que compitan con el contenido del usuario.

Tono de voz: directo, técnico cuando hace falta, sin marketing. Etiquetas y mensajes dicen exactamente qué hace cada cosa. Transmite confianza de herramienta profesional sin volverse fría.

Referencias de feel y calidad:
- **Raycast / Linear**: velocidad, command palette, atajos, nitidez, transiciones sutiles que no estorban.
- **Figma / Framer**: controles finos y paneles densos cuando la tarea lo pide, sin sentirse abrumador.
- **Coolors / Realtime Colors**: generación instantánea, interacción directa (barra espaciadora), copiar al vuelo en cualquier valor.

## Anti-references

- **Web de utilidades genérica**: páginas llenas de anuncios, cards todas iguales, gradientes morados de relleno, aire de "tool gratis cualquiera". FILO debe sentirse como una app, no como una landing de utilidades SEO.
- **SaaS azul corporativo**: plantilla con azul/morado por defecto, hero-metric, eyebrows en cada sección, ilustraciones isométricas.
- **Sobrecargada / colorida**: demasiados colores y adornos propios. La UI nunca debe competir cromáticamente con los colores que crea el usuario.
- **Dashboard de admin pesado**: panel empresarial recargado, denso y frío, sin personalidad.

## Design Principles

1. **Apártate del camino.** La interfaz es el lienzo neutro; los colores, paletas y resultados del usuario son el contenido. Si la UI llama la atención sobre sí misma, ha fallado.
2. **Velocidad es respeto.** Todo a un clic. Copiar al portapapeles en cualquier valor. Atajos y command palette. Cada fricción que se elimina es tiempo que se devuelve al usuario.
3. **Una app, no una colección de herramientas.** Diseñar para el flujo y la continuidad (enviar resultados de una herramienta a otra, biblioteca persistente), no para tareas aisladas. El pegamento es el producto.
4. **Practica lo que predicas.** FILO enseña y verifica contraste, escalas y buenas prácticas; su propia interfaz debe ser un ejemplo impecable de ellas.
5. **Carácter en los detalles, no en el ruido.** La identidad vive en el craft (microinteracciones, tipografía, un acento medido), nunca en decoración que compita con el trabajo del usuario.

## Accessibility & Inclusion

- **Objetivo WCAG 2.1 AA como mínimo** en toda la UI propia; aspirar a AAA en texto donde sea viable (FILO no puede recomendar contraste accesible y a la vez incumplirlo).
- **No depender solo del color** para transmitir significado (estados, validaciones): reforzar con icono, texto o forma. Coherente con que la app incluye simulador de daltonismo y sugerencias colorblind-safe.
- **Navegación completa por teclado**: atajos globales, command palette (Cmd/Ctrl+K), foco visible y orden de tabulación lógico.
- **`prefers-reduced-motion`**: toda animación necesita alternativa (crossfade o transición instantánea). La motion es sutil por defecto y nunca bloquea la tarea.
- **Tema claro y oscuro** con contraste verificado en ambos.
- **Offline-first / PWA**: la accesibilidad incluye disponibilidad sin conexión y rendimiento alto en equipos modestos.
