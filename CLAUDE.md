# Bachi para Firu — instrucciones del proyecto

Web de estudio de Bachillerato (Selectividad/PAU Madrid). Estado: 7 asignaturas listas; fechas y cronología en `PLAN.md` §0. `pagina.html` es el contenido original; la capa `ampliaciones/` añade teoría, simuladores, ejercicios, láminas y simulacros. Se genera con `sh build.sh`. Rama de trabajo: `claude/admiring-keller-1be6ou`. **Web pública = GitHub Pages** (https://thebillbull.github.io/bachi-firu/, desde `main`): se actualiza con `git push origin claude/admiring-keller-1be6ou:main` (autorizado por el usuario; si se deniega, PR hacia `main`); no lleva corrección con Claude (la página lo detecta sola). El artefacto privado de claude.ai es la versión con corrección. Detalles en `PLAN.md` §0. Convenciones y API: `herramientas/GUIA_TEMA.md`. Estado y plan: `PLAN.md`.

## Reglas permanentes
- **Ampliar, no recortar**: la teoría original se desarrolla más; no se quita nada salvo errores conceptuales reales. Se puede tocar `pagina.html` si es lo más simple, con tal de no perder contenido; `herramientas/pruebas/e2e_regresion.js` debe seguir dando «todo coincide».
- **Rigor**: toda cifra de ejemplos, ejercicios y simulacros se verifica con un script independiente (sympy/python). Toda función nueva de la interfaz se prueba pulsándola en el navegador (no solo montar el widget).
- **Coste**: el usuario paga por uso. Sigue las «Reglas de coste» de `PLAN.md` (máx. 2 agentes, encargos cortos, una tanda por ventana de uso, sin gigantismos).
- **La conversación principal debe ser LIGERA** (causa medida del gasto): cada acción relee TODO su contexto; en la conversación larga del 20–27-oct eso fueron ≈580.000 tokens por acción (una conversación nueva lee ≈20.000), y los 6 primeros agentes `fork` heredaron ese contexto y costaron tanto como la sesión principal. Por eso: la sesión principal solo orquesta; todo el trabajo pesado va a agentes NUEVOS con encargo corto; fusionar con `sh herramientas/fusionar_agente.sh <id>` (una llamada); sin leer archivos grandes ni imágenes en la principal; y **abrir una conversación nueva tras cada tanda** o cuando el contexto pase de ~150.000 tokens.
- **Estándar «con cariño»** (decisión del usuario, 27-oct-2026; se aplicó a Química II, Matemáticas II, Filosofía, Biología II e Historia de España y sigue para el resto): ver «4b» de `PLAN.md`. Calidad y claridad por encima de cantidad; gráficos e interactivos solo si aportan.
- **Obsidian / iPad está descartado**: no trabajar en `obsidian/` ni proponerlo.
- Comunica claro y breve, con cifras reales; nada de jerga interna (no «piloto»).

## Si hay un piloto automático en marcha
Sigue el protocolo de `PLAN.md` sección 11 (puertas de coste incluidas) sin esperar al usuario; al llegar a su punto de parada, para y resume con cifras.

## Cuando el usuario diga «continuamos»
1. Lee `PLAN.md` y `git status`/`git log -5` (¿hay trabajo sin fusionar en `.claude/worktrees/`?).
2. Dile en 3–4 líneas qué tanda toca, cuántos agentes usarás y el coste estimado según la tabla de `PLAN.md`; **empieza sin más preguntas** salvo que haya una decisión real pendiente.
3. Lanza como máximo 2 agentes nuevos con la plantilla de `PLAN.md`; fusiona sus ramas, regenera con `sh build.sh`, pasa regresión y verificaciones, haz commit y push.
4. Publica al cerrar la tanda: empuja a `main` para la web pública (Pages) y, si se puede, el artefacto privado (ver `PLAN.md` §0), actualiza `PLAN.md` (estado, cronología de §0 y coste medido), la nota del vault `Documentación-IT/05-Proyectos/Bachi Firu.md` en el equipo de Bill (mismas fechas que §0) y resume con cifras.
