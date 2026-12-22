# P4: Elements d’interactivitat i accessibilitat en webs

## 1. `input()`/`output()`, referència de plantilla i accessibilitat

### `input()` / `output()`
`PeliculasComponent` envia cada pel·lícula a `app-pelicula-card` mitjançant `input.required()`. En prémer **Ver ficha completa**, el fill emet la selecció amb `output()` i el pare mostra la fitxa completa amb un `signal`.

![Comunicació input/output](evidence/input-output.png)

### Referència de plantilla (`#cercaInput`)
El botó **Ir al buscador** utilitza `(click)="cercaInput.focus()"` sobre `#cercaInput` per situar directament el focus del teclat al cercador.

![Referència de plantilla #cercaInput](evidence/referencia-plantilla.png)

### Millores d'accessibilitat (ARIA i WCAG)
- `lang="es"`, `<nav aria-label="Navegación principal">`, botons natius `<button>`, `aria-label` als botons d'icona, `aria-expanded` al menú mòbil, `aria-pressed` a les targetes i `aria-live="polite"` al detall.
- Enllaç **Saltar al contenido principal** (`sr-only focus:not-sr-only`) cap a `<main id="contenido-principal">`.
- Focus visible (`outline: 3px solid #ffd54a`) i contrast WCAG AA ≥ 4,5:1 (blanc sobre `#0a0a0a`: 19,7:1; `neutral-300` sobre `#171717`: 12,6:1; blanc sobre `red-700`: 6,47:1).

![Accessibilitat i focus visible](evidence/accessibilitat-focus.png)

---

## 2. Disseny responsive i explicació dels dos breakpoints

S'han aplicat dos breakpoints amb Tailwind CSS a `/peliculas` i a la capçalera/menú, sense desbordament horitzontal (`overflow-x-clip`):

- **Breakpoint 1 (`min-[601px]` · tauleta, 768 px):** passa d'1 a **2 columnes** i el cercador es col·loca en fila.
- **Breakpoint 2 (`min-[901px]` · escriptori, 1440 px):** passa a **3 columnes** i mostra la navegació horitzontal completa (per sota de 901 px es mostra el menú hamburguesa).

### 1440 px
![Vista 1440px](evidence/responsive-1440px.png)

### 768 px
![Vista 768px](evidence/responsive-768px.png)

### 375 px
![Vista 375px](evidence/responsive-375px.png)

---

## 3. Comprovació en Chrome i Firefox

- **Interactivitat:** selecció de pel·lícules (`input()`/`output()`), filtratge i focus al cercador (`#cercaInput`) i obertura/tancament del menú mòbil funcionen correctament en **Chrome** i **Firefox**.
- **Navegació amb teclat:** recorregut complet amb `TAB` i `SHIFT+TAB` amb focus visible, i activació de botons i enllaços amb `ENTER` i `ESPAI`, sense `tabindex` positius.
- **Incidències detectades:** cap incidència en el comportament ni desbordament horitzontal a 375 px, 768 px i 1440 px.
