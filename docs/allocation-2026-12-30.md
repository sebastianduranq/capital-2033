# Capital 2033 v2.8.6 — distribución de presupuesto y valoración (30-12-2026)

## Alcance
Mejora de cálculo sobre datos ya publicados y fechados en v2.8.5. No agrega cotizaciones en vivo, nuevas cifras financieras, operaciones ni comparaciones de índices. Conserva fuentes de los informes primarios, historial Zesty y contraste CMF/Bolsa. Los saldos y posiciones usados por la interfaz son locales al navegador.

## Comparación
En Análisis y ranking → Oportunidades → Distribuir presupuesto, se reutilizan filtros, saldo CLP, comisión y DY objetivo. Compara una posición, dos o tres sectores distintos. Por defecto, solo prioridades 2/3 del motor; prioridad 2 no implica cobertura completa. Para explorar nivel 1 con alertas hay una casilla explícita, desactivada inicialmente. Se descartan precios de más de siete días, escenarios sin DPA/estrés o sin unidades asequibles, y cortes de dividendos de más de 30 días; la opción de ver precios antiguos no los habilita para distribución.

Búsqueda acotada: candidatos individuales de todo el conjunto filtrado; combinaciones con los primeros 12 ordenados por prioridad y rendimiento marginal del objetivo elegido. Dos sectores: proporciones 40/60, 50/50, 60/40; tres sectores: variantes de 33/33/34 y 30/30/40. Cada variante compra unidades enteras con comisión por posición redondeada hacia arriba, rellena saldo residual sin superar 60%/40% del presupuesto por posición, y mantiene sectores distintos y reconocidos. Compara primero prioridad mínima de sus integrantes, luego si la concentración es conocida, menor número de alertas de concentración y finalmente el ingreso bajo estrés (por defecto) o ingreso base elegido; desempates por ingreso base y monto utilizado. El resultado es el mejor encontrado en esa búsqueda, no optimización global ni recomendación. Las posiciones con alerta no se convierten en inversiones validadas.

Muestra costo total, comisiones, saldo, cantidad y precio de referencia fechado, ingreso bruto anual, promedio mensual, proporción de meta local y DY sobre desembolso; estrés aplica DPA conservador de v2.8.5. No incluye impuestos, ejecución ni cambios en precios. Concentración posterior utiliza principal agregado a valoración CLP de cartera registrada, no comisiones; ponderaciones posteriores de cada sector se calculan para la combinación completa. Si no hay concentración acreditada, está explícitamente pendiente.

## Valoración histórica
- Precio/valor patrimonial: ratio del precio de referencia respecto del valor contable/NAV documentado; conservar tipo y fecha. No equivale a margen de seguridad intrínseco.
- P/utilidad 2025 aproximado: precio dividido por utilidad atribuible 2025 por acción, estimada como utilidad atribuible anual (M$ multiplicada por 1000) / acciones de cierre 2025 verificadas. No es el EPS ponderado/diluido reportado ni múltiplo TTM. Solo disponible donde hay datos alineados (cinco emisores del lote CMF 2025); si utilidad no positiva, ratio pendiente. La columna enlaza EEFF y fuente de acciones. No se calcula para fondos sin cifras comparables.
- CAGR DPA 2017–25: (DPA 2025 / DPA 2017)^(1/8) − 1, solo si los nueve años completos tienen observaciones y base positiva. Historial de pagos totales puede incluir extraordinarios; no representa crecimiento futuro ni pagos ordinarios auditados. 2026 se excluye por período parcial. Se puede ordenar por ambos indicadores; datos ausentes quedan al final.

## Pendientes
Ampliar EEFF 2026, conciliación de dividendos 2017–26, ajuste por eventos corporativos, cobertura y valoración específica por sector. Revisar EPS ponderado y deuda neta cuando existan fuentes comparables y actualizadas. No calcular valor intrínseco con supuestos no acreditados.
