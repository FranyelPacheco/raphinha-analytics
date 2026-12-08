# Raphinha 11 — Archivo deportivo

Una portada fotográfica identifica al jugador. El archivo usa composiciones de prensa deportiva con marcadores amplios, listas de resultados y notas de fuente. La portada combina azul marino, diagonales granates y acentos dorados del Barça. En Trayectoria, la paleta del equipo se limita a sus cifras de partidos y goles.

```yaml
palette:
  background: "#090d1c"
  surface: "#141b31"
  raised: "#232b47"
  border: "#38415e"
  control_border: "#656e8e"
  stripe: "#841645"
  editorial_blue: "#172b60"
  text: "#f5f4f0"
  muted: "#b6bbcf"
  action_and_focus: "#ffd669"
  assists: "#b6c6ff"
  error: "#ffb4bd"
  success: "#b6e5bf"
typography:
  display: "Barlow Condensed 800"
  text: "Inter 400–700"
  data: "ui-monospace, Consolas"
layout:
  max_width: "1280px"
  gutter: "16–72px"
  controls: "44px de altura mínima para controles principales"
  corners: "Rectos en controles, filas y superficies"
  motion: "Transiciones de 150–220 ms para selección, foco y cambio de ficha"
accessibility:
  contrast: "WCAG AA: 4.5:1 para texto y 3:1 para texto grande y controles"
  focus: "Anillo visible de 2 px y margen para la cabecera fija"
  data: "Tablas junto a gráficos; resultado por texto, forma y color"
  reduced_motion: "Sin desplazamiento animado ni transiciones perceptibles"
```

- Portada con 48 fotogramas WebP transparentes construidos a partir de 12 poses generadas con ImageGen y alineadas por el pie de apoyo. La escena permanece fija durante la celebración y el desplazamiento controla el fotograma en ambos sentidos. Con movimiento reducido se muestra la pose inicial.
- Partidos con un marcador, una ficha y una lista. El campo sobre azul es una ilustración editorial que no representa coordenadas de juego.
- Estadísticas con totales y desglose por competición. Reservar las cifras de récord para su fuente oficial.
- Palmarés con imágenes de copas del FC Barcelona e iconos para los títulos portugueses. Escudos locales de API-Sports para partidos y trayectoria. Datos curiosos con fotografía y fuentes.
- Marca propia del dorsal 11, iconos Lucide para controles y scrollbar en la paleta.
