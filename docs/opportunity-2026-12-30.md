# Capital 2033 — v2.8.5 | Motor de oportunidades (2026-12-30)

## Objetivo y alcance
Investigación de instrumentos que puedan aportar a una meta de dividendos sostenibles; no trading, comparación IPSA, ni ejecución de órdenes. El ranking de partida de Zesty cuenta con 100 instrumentos; no todos tienen series anuales, estados financieros, cobertura distributiva o valoración patrimonial verificados. El lote añade 22 observaciones públicas de mercado (18 del 30-12, 2 del 29-12, FROWARD del 22-12 y QUILICURA del 15-12) y 4 fichas de negocio con fuentes identificadas. No sustituye la verificación integral de la Bolsa/CMF.

## Fuentes y períodos
Archivo `opportunity-evidence.json`: fecha de consulta, unidades, indicadores y URLs de documentos. Cotizaciones: Zesty, ficha pública de mercado chileno vía MCP; fecha de última información de volumen, no certificación de cierre oficial ni libro de órdenes en directo. Mercado cerrado en todas las observaciones. El histórico y las referencias patrimoniales se conservan del lote Zesty anterior y de los EEFF CMF ya incorporados.

- **QUINENCO**: informe consolidado 3T 2026 (30-09) y comunicación de propuesta de dividendo 2025. Resultado atribuible trimestral +15,4% interanual; caja/deuda corporativas en MM pesos; no extrapolar ni combinar con deuda consolidada bancaria. Falta cobertura anual verificable de distribuciones.
- **HABITAT**: resultados ene-sep 2026, EEFF septiembre 2026 y política de dividendos. Utilidad disponible crece ~36%, utilidad neta cae ~22%. ROE informado 24,6%. Política mínima de 90% sobre utilidad disponible no prueba cobertura o dividendo futuro.
- **CFINRENTAS**: presentación resultados septiembre 2026. Ocupación 98,2%, LTV 41,7%; costo real de deuda de 2,91% a 3,36%; caja 12M KPI en MM pesos. No calcular payout/cobertura mezclando UF y CLP. BNP y distribución requieren conciliación normalizada.
- **ZOFRI**: hecho esencial de junta 2026 (ejercicio 2025) publicado en Bolsa; 80% de utilidad 2025 y política futura de hasta 100% condicionada. EEFF CMF 2025 preexistentes. Indicadores 3T 2026 por verificar.

## Reglas de cálculo
- Precio de entrada por DY objetivo = DPA escenario / DY deseado; no valoración intrínseca ni recomendación. Descuento patrimonial visible por separado, respetando tipo, fecha y fuente del valor.
- Escenario de DPA = menor entre mediana de dividendos totales 2022–25 y DPA TTM sin extraordinarios separados; posible mezcla de distribuciones no recurrentes no identificadas. Requiere historia disponible; no es pronóstico.
- Estrés ilustrativo = mínimo entre menor DPA anual 2022–25 y 75% del escenario. Cuenta recortes anuales y constancia 5/5. Ingreso anual bruto = unidades × DPA; mensual = anual/12 (no calendario ni flujo garantizado). DY sobre desembolso total incluye comisión configurada; no contempla impuestos.
- Prioridad de estudio (no puntuación de seguridad): no simular como vigente un precio >7 días aunque usuario habilite escenarios antiguos. Nivel más alto exige período fundamental ≤180 días, sin indicadores pendientes o adversos, historia completa y <2 recortes, constancia 5/5, DY escenario objetivo, liquidez observada en ≤7 días (presencia y brecha ≤5%), concentración actual y simulada bajo 10% por instrumento y 25% por sector, sin extraordinarios separados. Nivel intermedio puede tener coberturas pendientes; nivel restante evidencia incompleta/alertas. Dentro de cada nivel se ordena por DY sobre costo y luego ingreso anual. Ningún candidato puede obtener el máximo con cobertura pendiente.
- Umbrales heurísticos, editables en futuras versiones: no son estándares regulatorios, ni garantía de solvencia, liquidez o retorno. Modelo específico: caja/deuda corporativa en holdings, utilidad disponible y ROE en AFP, ocupación/LTV/caja en fondos inmobiliarios; FCF y ROE en operativas con fuentes verificadas. No aplicar FCF industrial a bancos/fondos/AFP indiscriminadamente.
- La concentración usa posiciones y precios registrados localmente; no se transmite al repositorio. El importe del presupuesto no es una orden. Simulaciones usan unidades enteras, comisión configurada, saldo no negativo; el spread/volumen es histórico y no asegura ejecución.

## Pendientes
Completar EEFF 2026 y cobertura normalizada por modelo; conciliar dividendos ordinarios/extraordinarios y ajustes corporativos 2017–26 con CMF/Bolsa; ampliar liquidez y valoración a todo el universo. La serie de precios oficial y su actualización automatizada siguen siendo independientes. No se inventan métricas ni se publican datos personales, credenciales o posiciones.
