# DESIGN.md — Dark Editorial Blaugrana (#11)

```yaml
palette:
  bg_primary: "#070913"      # Noche Camp Nou profunda
  bg_surface: "#0D1224"      # Tarjetas editoriales
  bg_elevated: "#131B33"     # Hover / modales / dropdowns
  border_subtle: "#1E294A"   # Líneas finas de grilla
  garnet: "#A50044"          # Granate FC Barcelona (acento principal)
  garnet_glow: "#D91B5C"     # Hover / highlights granate
  blau: "#004D98"            # Azul FC Barcelona (acento secundario)
  blau_bright: "#1D7AFC"     # Datos / líneas SVG azul
  gold: "#EDBB00"            # Oro palmarés / #11 / capitanía
  text_primary: "#F4F6FB"    # Contraste >= 14:1 sobre bg_primary
  text_muted: "#94A3B8"      # Contraste >= 6.5:1 sobre bg_primary
  success: "#10B981"
  danger: "#EF4444"

typography:
  display: "'Syne', 'Space Grotesk', system-ui, sans-serif"
  body: "'Inter', system-ui, sans-serif"
  mono: "'JetBrains Mono', monospace"

spacing_radius:
  card_radius: "4px"         # Estética editorial afilada (cero rounded-full en badges)
  badge_style: "border-l-2 + font-mono uppercase tracking-wider rounded-xs"
  scrollbar: "6px thin, track #070913, thumb #A50044 -> #EDBB00 hover"

accessibility:
  wcag_target: "AA (4.5:1 body, 3:1 large)"
  reduced_motion: "Respetar prefers-reduced-motion en todas las transiciones"
```
