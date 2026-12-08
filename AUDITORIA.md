# Auditoría de Raphinha 11

## Diagnóstico inicial

La aplicación React/Vite ya ofrece temporadas, cinco partidos, trayectoria, trofeos, quiz y participación persistente. La portada y las secciones reutilizan tarjetas con el mismo peso, varias capas de degradado y destellos. En el acceso directo a Partidos cuesta distinguir el marcador del resto de metadatos y verificar la actuación. La navegación desaparece en móvil. El selector personalizado carece de un recorrido de teclado completo y varias secciones dependen de animaciones de entrada para mostrarse.

Los marcadores conservan orden local/visitante, pero la presentación anterior podía poner siempre al Barça a la izquierda. Las notas de partido y el radar `OVR 92` carecen de metodología. El JSON tiene cuatro temporadas y cobertura parcial. Hay diferencias en las asistencias entre fuentes y la fecha de escritura se mostraba como fecha de datos. El script mezcla totales nuevos con desglose y métricas avanzadas antiguos. La comunidad puede mezclar votos y mensajes sembrados con actividad real y presentar escrituras fallidas como éxitos locales.

## Referentes y decisiones

| Referente | Patrón superior | Aplicación original |
| --- | --- | --- |
| [Cristiano Ronaldo](https://www.cristianoronaldo.com/signature-museum) | Marca personal reconocible por el dorsal y una narrativa de carrera propia. | Marca tipográfica Raphinha 11 y jerarquía de portada. |
| [Messi](https://messi.com/) | Separación visible entre biografía, fichas, palmarés y medios. | Entradas a trayectoria, palmarés y archivo audiovisual con fuentes. |
| [Mbappé](https://kylianmbappe.com/en/launch-of-my-website/) | Hitos por etapa y acceso específico a récords. | Cronología por club, con un hito documentado y fecha por etapa. |
| [FotMob](https://www.fotmob.com/) | Resultado y equipos se leen de un vistazo, con filtros cerca del listado. | Marcador con orden local/visitante, búsqueda inmediata y filtro por competición. |
| [Sofascore](https://www.sofascore.com/) | Navegación por competición y niveles de detalle. | Ficha seleccionable con contribución de Raphinha y enlace al acta o crónica. |
| [Messi vs Ronaldo](https://www.messivsronaldo.app/) | Comparaciones con alcance explícito y tablas que complementan gráficos. | Comparativa de temporadas y alcance por competición con números legibles sin depender del color. |
| [Opta Analyst](https://theanalyst.com/) | Una historia principal precede a las cifras y explica su contexto. | Partido destacado, crónica breve, fuente original y récords acotados. |

Los referentes aportan patrones de navegación, lectura y atribución. La composición, el color, las marcas tipográficas y el código son propios. La fotografía editorial requiere ficha de autor y licencia. Las retransmisiones se enlazan a sus titulares.

En navegador se observó el montaje fotográfico monocromo de Cristiano, la navegación multilingüe de Mbappé, las estructuras de marcadores de FotMob y Sofascore y la comparación frontal de Messi vs Ronaldo. FotMob y Sofascore mostraron estados de carga durante parte de la captura. La captura de Messi fue bloqueada y la de Opta quedó en la pantalla de espera. Sus estructuras y etiquetas públicas se revisaron con la extracción web.

## Plan priorizado

1. **P0 · Fundaciones y Partidos.** Sistema visual, portada, navegación responsive, búsqueda, filtros, detalle y voto. Comprobar orden de cada marcador y enlace a fuente.
2. **P1 · Estadísticas e historia.** Comparativa con tabla, filtro por temporada y datos avanzados con límites explícitos. Rehacer trayectoria y palmarés. Añadir récords trazables y enlaces audiovisuales oficiales.
3. **P1 · Comunidad y datos.** Mantener quiz, muro, reacciones y fallback local. Distinguir estados de lectura y escritura. Corregir sincronización para no mezclar coberturas. Revisar permisos y metadatos sin cambiar de stack.
4. **P2 · Verificación.** Navegar por todas las secciones en escritorio, tablet y móvil, comprobar flujos y teclado, ejecutar compilación y controles disponibles. Documentar límites de fuentes, producción y accesibilidad.

## Cambios y verificación

- **Datos.** Las cuatro temporadas completas se concilian con el desglose de [FBref](https://fbref.com/en/squads/206d90db/roster/Barcelona). En 2025/26, el snapshot pasó de 44 partidos y 26 goles a 33 y 21. Las marcas europeas usan los criterios oficiales, que difieren en asistencias. [FBref 2025/26](https://fbref.com/en/squads/206d90db/2025-2026/roster/Barcelona-Roster-Details) · [UEFA 2024/25](https://www.uefa.com/uefachampionsleague/news/0291-1be52628e744-a25f57a62887-1000--champions-league-top-scorers-serhou-guirassy-leads-the-way/)
- **Navegador.** Chromium con Playwright a 1440×900, 820×1180, 390×844 y 320×800. Ocho secciones sin desbordamiento horizontal. Capturas revisadas en escritorio y móvil. Aprobados enlace directo, búsqueda sin tildes, filtros, marcador visitante, teclado en el selector, navegación móvil, idioma persistente, voto, muro, reacción y quiz.
- **Conectividad.** Supabase simulado para carga, fallo de lectura, reintento y fallo de escritura. Las escrituras fallidas conservan el formulario y el voto puede reintentarse. Se eliminan las muestras en instalaciones nuevas y de las lecturas locales heredadas. Una base compartida ya inicializada podría conservar filas de muestra.
- **Verificación técnica.** Aprobaron `typecheck`, validación del snapshot, build, `git diff --check` y `npm audit` (0 vulnerabilidades reportadas). React Doctor obtuvo 90/100 con cuatro advertencias de complejidad. Se abrió `http://localhost:5173/#matches` y el preview de producción en Chrome, con el ancla colocada bajo la cabecera. El preview cargó la CSP y el bundle quedó libre de la clave deportiva. El repositorio carece de scripts propios de lint y tests. OpenCode devolvió `Invalid credential` con tres modelos gratuitos. La comprobación se ejecutó con Playwright local.

## Límites para producción

- **PostgreSQL aislado.** Probado con PostgreSQL 17.5 en memoria (PGlite 0.4.3), en una base nueva y otra inicializada con el esquema anterior de Git. Para `anon` y `authenticated` se verificaron RLS activo, lectura, publicación con las cuatro columnas del formulario e incremento de reacción y voto por RPC. El catálogo confirmó que ambos roles carecen de permisos de modificación directa de contadores. Una segunda aplicación del esquema conservó mensajes y votos. Una instalación nueva comienza con el muro vacío y cinco partidos a cero. La actualización conserva también las muestras heredadas.
- **PostgREST local.** El 4 de diciembre de 2026 se aplicó `supabase/schema.sql` a una base desechable PostgreSQL 17.9 con PostgREST 16.6. El cliente Supabase de la app usó un JWT local con rol `anon` y el proxy de Vite para resolver `/rest/v1`. Chrome publicó (HTTP 201), reaccionó (200) y votó (200). Edge, en un perfil independiente, leyó y volvió a leer tras recargar el mensaje, 1 reacción y 1 voto. Las lecturas devolvieron 200 y PostgreSQL confirmó los totales. Sin errores de consola o JavaScript. Los tres intentos con OpenCode fallaron y la comprobación final se ejecutó con Playwright local.
- **Supabase gestionado.** Queda por verificar la pasarela y la clave pública de un proyecto de pruebas identificado y autorizado. Antes de abrir la comunidad al público quedan la moderación, los límites de participación y la decisión sobre las muestras que pudieran existir en la base de destino.
- **SEO y rendimiento.** Metadatos sociales, título, descripción y alternativa sin JavaScript en el HTML. Las secciones comparten una URL indexable. Canonical, sitemap, vistas previas sociales absolutas y métricas de campo requieren un dominio configurado. [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- **Cobertura.** El archivo de partidos es una selección de 2024–2025. La comparativa muestra temporadas completas hasta 2025/26. La temporada activa y métricas avanzadas con alcance desigual quedan fuera de las cifras publicadas.
