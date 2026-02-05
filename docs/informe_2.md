# 📘 Informe Académico 2

---

## 1. Selección de Funcionalidades

Para esta segunda entrega priorizamos funcionalidades clave para construir un MVP funcional y educativo, enfocado en el circuito principal del sistema: operar → ver impacto → aprender.

La priorización se basó en:

- Objetivos del proyecto
- Investigación con usuarios
- RF/RNF del Informe 1

---

### Funcionalidades Prioritarias

1. **Cuenta simulada + Depósito/Retiro**

   Permite practicar sin riesgo.  
   ✔ Responde al miedo a “perder plata real” detectado en entrevistas.  
   ✔ Cubre RF11 y parte de UC-04.

2. **Listado de activos + búsqueda**

   Solo criptomonedas para simplificar la primera versión.  
   ✔ Cubre RF4 y parte de RF12.

3. **Flujo compra/venta con pantalla de confirmación**

   Evita errores y aumenta la confianza del usuario.  
   ✔ Cubre RF5, RF9, UC-01.

4. **Cartera (positions) + P&L**

   Permite ver ganancias/pérdidas en tiempo real.  
   ✔ Cubre RF6, UC-02.

5. **Historial de operaciones + CSV**

   Permite revisar movimientos y exportarlos.  
   ✔ Cubre RF7, RF8, UC-03.

6. **Costos hipotéticos**

   Educativo para entender comisiones.  
   ✔ Cubre RF10.

7. **Comparador de activos**

   Funcionalidad media, pero agrega valor al análisis.

---

### ¿Por qué se priorizaron?

✔ Enfocado en el objetivo del proyecto: aprender operando sin riesgo  
✔ Basado en problemas reales expresados por usuarios  
✔ Respaldado por RF críticos  
✔ Permite cerrar un MVP completo sin sobrecargar el alcance

---

### Funcionalidades postergadas

| Funcionalidad                 | Motivo                                |
| ----------------------------- | ------------------------------------- |
| Autenticación real            | Requiere backend y seguridad          |
| Múltiples cuentas / Modo REAL | Complejidad innecesaria en esta etapa |
| Filtros avanzados             | No aportan al MVP                     |
| Glosario interactivo          | No es crítico para el flujo principal |
| Auditoría avanzada            | Sólo útil en producción               |

---

### Mapa de Priorización

| Prioridad | Funcionalidad                   | Estado          |
| --------- | ------------------------------- | --------------- |
| Alta      | Comprar/Vender con confirmación | ✔ Implementado |
| Alta      | Cartera + Costo Promedio + P&L  | ✔ Implementado |
| Alta      | Modo Simulado (saldo virtual)   | ✔ Implementado |
| Alta      | Historial + CSV                 | ✔ Implementado |
| Media     | Comparador de activos           | ✔ Implementado |
| Media     | Búsqueda simple                 | ✔ Implementado |
| Baja      | Autenticación real              | ✖ Pendiente    |
| Baja      | Glosario interactivo            | ✖ Pendiente    |
| Baja      | Filtros avanzados               | ✖ Pendiente    |

---

## 2. Usabilidad y Accesibilidad

### Diseño de UI

- Bootstrap 5 + style.css personalizado
- Gradientes, sombras suaves y espaciado moderno
- Tarjetas (cards) para separar secciones
- Botones consistentes y redondeados
- Alertas fijas y accesibles
- Tipografías claras y minimalistas

---

### Diseño de UX

Enfoque en simplicidad, claridad y prevención de errores:

- Flujo guiado: Seleccionar activo → Confirmar → Ejecutar
- Totales automáticos
- Estados vacíos explicados
- Feedback inmediato en alertas
- Consistencia visual en todos los módulos

---

### Heurísticas de Nielsen aplicadas

✔ Visibilidad del estado  
✔ Prevención de errores  
✔ Consistencia  
✔ Feedback inmediato  
✔ Reconocer antes que recordar  
✔ Minimalismo visual

---

### Accesibilidad (WCAG 2.1)

- Buen contraste
- Diseño responsive
- Jerarquía correcta de headings
- Botones grandes, tocables
- Estados de foco visibles
- Lenguaje claro

**Pendientes:**

- Modo alto contraste
- Selector de tamaño de texto
- Glosario accesible

---

## 3. Calidad de Código

### Estándares aplicados

- ESLint
- Prettier
- Convenciones de commits (feat / fix / refactor)
- Nombres descriptivos y código limpio

---

### Arquitectura

**domain/** → lógica pura

- Asset
- Position
- Account
- Country
- CountryList

Independiente del DOM → perfecto para testear.

**interface/** → UI

- Event listeners
- Render de listas y posiciones
- HTML / JS / Bootstrap

---

### Principios aplicados

- SRP (Responsabilidad Única)
- Validaciones estrictas
- Código defensivo (errores claros)
- Funciones pequeñas y específicas

---

## 4. Pruebas Unitarias

### Alcance

| Clase       | ¿Qué valida?                            | Importancia |
| ----------- | --------------------------------------- | ----------- |
| Asset       | Datos obligatorios y precio válido      | Alta        |
| Position    | P&L, buy/sell, casos borde              | Crítica     |
| Account     | Compras, saldo, trades                  | Crítica     |
| Country     | Validaciones de datos                   | Media       |
| CountryList | Elementos únicos, errores y casos borde | Media       |

---

### Cobertura (aproximada)

| Módulo      | Cobertura | Observaciones                    |
| ----------- | --------- | -------------------------------- |
| Asset       | 100%      | Casos válidos + inválidos        |
| Position    | 100%      | Buy, Sell, P&L, borde            |
| Account     | 90–100%   | Validaciones de saldo y cantidad |
| Country     | 100%      | Nombre/capital + toString        |
| CountryList | 100%      | Únicos + inválidos               |

---

### Casos cubiertos

- Compras válidas
- P&L correcto
- Ventas parciales
- Errores por saldo insuficiente
- Activos inválidos
- Países inválidos o duplicados
- Validación de nombres y atributos

---

## Descripción del Trabajo Individual

En esta segunda entrega, cada integrante del equipo asumió tareas específicas centradas en la implementación de funcionalidades, pruebas unitarias, mejoras de interfaz y validación de usabilidad.  
A continuación se detalla cronológicamente el aporte de cada uno, manteniendo el estilo y organización del Informe Académico 1.

---

## Trabajo de Nicolas Seoane

### 2025-10-15 — Ajustes iniciales de interfaz y navegación

**Horas:** 2 h

**Actividades:**

- Revisión y ordenamiento de index.html, trade.html y order.html.
- Organización de botones y estructura general de navegación.
- Limpieza visual de la tarjeta "Simular operación".

---

### 2025-10-16 — Mejoras de UI/UX

**Horas:** 2 h

**Actividades:**

- Ajustes de colores y espaciados en style.css.
- Homogeneización de botones, tamaños y tipografías.
- Pruebas de la zona de alertas.

---

### 2025-10-18 — Historial y Exportar CSV

**Horas:** 3 h

**Actividades:**

- Implementación del historial de operaciones en la interfaz.
- Programación del botón de exportación CSV.
- Pruebas manuales con casos reales (compra, venta, fondos).

---

### 2025-10-19 — Comparador de activos

**Horas:** 2 h

**Actividades:**

- Desarrollo del comparador simple entre activos.
- Manejo del DOM para mostrar valores en paralelo.
- Validaciones de errores y estados vacíos.

---

### 2025-10-21 — Validaciones de usabilidad

**Horas:** 1.5 h

**Actividades:**

- Pruebas con dos usuarios reales.
- Ajustes en textos, botones e indicadores de error.
- Mejora de mensajes de alerta y feedback.

---

### 2025-10-15 — Lógica del dominio (Account, Position, Asset)

**Horas:** 3 h

**Actividades:**

- Implementación y refactor de métodos principales (buy, applyBuy, applySell).
- Validaciones de saldo, precio, cantidad y consistencia.
- Pruebas manuales de cálculos (P&L, promedio ponderado).

---

### 2025-10-16 — Pantalla de órdenes (order.html)

**Horas:** 2.5 h

**Actividades:**

- Conexión completa entre interfaz y dominio.
- Implementación del flujo completo “iniciar orden → confirmar → ejecutar”.
- Cálculo automático del total y costos hipotéticos.

---

### 2025-10-17 — Implementación de Cartera

**Horas:** 2 h

**Actividades:**

- Renderizado de posiciones: cantidad, promedio, P&L.
- Corrección de cálculos y manejo de estados vacíos.
- Colores diferenciados para P&L positivo/negativo.

---

### 2025-10-18 — Pruebas Unitarias (Jest)

**Horas:** 3 h

**Actividades:**

- Implementación de todos los tests del dominio:
  - asset.test.js
  - position.test.js
  - account.test.js
  - country.test.js
  - countrylist.test.js
- Resolución de errores base detectados en testing.
- Verificación de casos borde y errores esperados.

---

### 2025-10-20 — Accesibilidad (WCAG 2.1)

**Horas:** 1.5 h

**Actividades:**

- Revisión de jerarquía semántica (h1/h2/h3).
- Validación de contraste y tamaños táctiles.
- Documentación de criterios aplicados en el informe.

---

#### Horas totales de Nicolás: 22,5 h

---

## Tabla Resumen del Trabajo Individual

| Integrante     | Horas totales | Actividades clave                                                                                                         |
| -------------- | ------------: | ------------------------------------------------------------------------------------------------------------------------- |
| Nicolas Seoane |        22,5 h | Desarrollo completo: UI/UX, navegación, historial + CSV, comparador, dominio, operaciones, cartera, tests unitarios, WCAG |

---

## Reflexión del Equipo

En esta segunda entrega pasamos de un enfoque más analítico (Informe 1) a la implementación real del simulador. Esto implicó desafíos técnicos, de diseño y de coordinación, pero nos permitió validar la estructura del proyecto y demostrar un MVP funcional, usable y probado.

### Organización y Comunicación del Equipo

Durante esta etapa conseguimos una dinámica más ordenada y eficiente que en la entrega anterior. Aplicamos buenas prácticas tanto técnicas como de coordinación interna.

#### Uso de Git Flow y PRs pequeños

Cada integrante trabajó en ramas feature/ específicas.  
Se evitó que un mismo commit modificara múltiples módulos.  
Los Pull Requests fueron pequeños y revisados por el compañero antes de mergear.  
Esto permitió detectar errores temprano y mantener la estabilidad de dev.

#### Comunicación más clara y enfocada

Antes de empezar cada funcionalidad, definimos su alcance concreto.  
Se usaron comentarios en los PRs para explicar decisiones claves.  
Las reuniones fueron breves y con objetivos puntuales, lo que aceleró avances.

#### División equilibrada del trabajo

UI/UX, navegación, historial, comparador y exportación CSV.  
Lógica del dominio, flujo compra/venta, confirmación, cartera, validaciones y testing.

### Resolución de Problemas y Desafíos Técnicos

- Separación UI ↔ lógica de dominio.
- Corrección de cálculos de P&L y costo promedio.
- Estructuración del historial y exportación CSV.
- Unificación del flujo de interfaz.
- Configuración de Jest con módulos ES.

### Aprendizajes de esta Etapa

- Importancia de testear desde el principio.
- El dominio como corazón del sistema.
- Preferencia de los usuarios por simplicidad.
- Relevancia real de la accesibilidad.

### Aspectos a Mejorar para Próximas Etapas

1. Mejor planificación previa a codificar.
2. Centralizar validaciones.
3. Glosario interactivo.
4. Pruebas de integración.

### Conclusión General

Se logró un MVP funcional con flujo completo de compra/venta, cartera con P&L, historial con CSV, comparador de activos, lógica sólida, UI clara y arquitectura testeable.  
La base construida permite avanzar hacia funcionalidades más complejas en futuras entregas.
