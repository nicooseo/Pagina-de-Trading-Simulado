# Segunda instancia – FIS

**Proyecto:** Simulador de Trading de Criptomonedas  
**Curso:** Fundamentos de Ingeniería de Software  
**Estudiante:** Nicolás Seoane  
**Fecha:** 22 de enero de 2026

---

## Ramas y git

Para la realización de esta segunda instancia se utilizó una estrategia de versionado simple, adecuada al tamaño y contexto académico del proyecto.

- **Rama `main`:** contiene la versión estable del proyecto. Se integró el contenido final de la segunda instancia mediante un merge desde la rama `develop`.
- **Rama `develop`:** se creó para consolidar todos los cambios de la segunda instancia (rediseño de interfaz, validaciones, pruebas) antes de integrarlos a `main`.

**Flujo de trabajo implementado:**

1. Se creó la rama `develop` desde `main`
2. Se agregaron y commitearon todos los cambios del proyecto (23 archivos modificados/agregados, incluyendo documentación, código fuente y tests)
3. Se realizó el merge de `develop` a `main`
4. Se pushearon ambas ramas al repositorio remoto en GitHub

Los commits se realizaron siguiendo una convención clara con mensajes descriptivos, lo que facilitó el seguimiento de los cambios realizados sobre la interfaz y las funcionalidades.

---

## Especificación

La segunda instancia se centró en un caso de uso relacionado con la mejora de la interfaz de usuario, manteniendo inalterada la lógica de negocio.

**Nota importante:** Gran parte de la interfaz y funcionalidades se desarrollaron desde cero para esta instancia. Esto incluye el rediseño completo del HTML/CSS con sistema de navegación por tabs, la reestructuración del código JavaScript modular, y la implementación de nuevas validaciones y controles. Si bien se reutilizó la lógica de dominio de la primera instancia, la capa de presentación y la interacción usuario-sistema fueron completamente reconstruidas.

### 1. Requerimiento

**ID:** RF-02  
**Título:** Navegación entre secciones del simulador

**Descripción:**  
El sistema debe permitir al usuario navegar de forma clara e intuitiva entre las diferentes secciones funcionales del simulador (trading, órdenes, historial), facilitando el acceso rápido a cada funcionalidad sin perder el contexto de uso.

**Actor:** Usuario del simulador  
**Prioridad:** Alta

**Justificación de prioridad:**  
La prioridad es alta porque una navegación eficiente es fundamental para la experiencia de usuario, permitiendo realizar operaciones de forma fluida y acceder a la información necesaria en el momento adecuado.

### 2. Requerimiento

**ID:** RF-03  
**Título:** Visualización consolidada de la cartera del usuario

**Descripción:**  
El sistema debe mostrar al usuario de manera consolidada la información principal de su cuenta, incluyendo saldo disponible, valor total del portafolio y resumen de posiciones actuales, para que pueda tomar decisiones informadas sobre sus operaciones.

**Actor:** Sistema  
**Prioridad:** Alta

**Justificación de prioridad:**  
Es crítico que el usuario tenga visibilidad constante del estado de su cartera para evaluar el impacto de sus decisiones de inversión y gestionar su riesgo adecuadamente.

### 3. Requerimiento

**ID:** RF-04  
**Título:** Validación de operaciones de compra

**Descripción:**  
El sistema debe validar que todas las operaciones de compra cumplan con restricciones de saldo disponible y cantidades válidas antes de procesar la transacción.

**Actor:** Sistema  
**Prioridad:** Alta

**Justificación de prioridad:**  
La validación es crítica para mantener la integridad del modelo financiero del simulador. Evita operaciones inconsistentes que podrían resultar en comportamiento inesperado.

---

### 4. Requerimiento

**ID:** RF-05  
**Título:** Validación de operaciones de venta

**Descripción:**  
El sistema debe validar que el usuario posee la cantidad de activo que desea vender antes de permitir la transacción.

**Actor:** Sistema  
**Prioridad:** Alta

**Justificación de prioridad:**  
Garantiza que no se puede vender activos que no se poseen, manteniendo la consistencia del portafolio.

---

### 5. Requerimiento

**ID:** RF-06  
**Título:** Visualización de estado de cartera en tiempo real

**Descripción:**  
El sistema debe mostrar la cartera actual con valores actualizados, incluyendo cantidad poseída, precio unitario y valor total de cada activo.

**Actor:** Sistema  
**Prioridad:** Media

**Justificación de prioridad:**  
Permite al usuario monitorear su portafolio en tiempo real, facilitando decisiones de inversión informadas.

---

### 6. Requerimiento

**ID:** RF-07  
**Título:** Visualización de historial de operaciones

**Descripción:**  
El sistema debe mantener y mostrar un registro completo de todas las operaciones realizadas (compras y ventas) con detalles de tipo, activo, cantidad, precio y fecha.

**Actor:** Sistema  
**Prioridad:** Media

**Justificación de prioridad:**  
El historial permite auditoría de decisiones de inversión y análisis posterior de estrategias implementadas.

---

### 7. Requerimiento

**ID:** RF-08  
**Título:** Cálculo de ganancias y pérdidas

**Descripción:**  
El sistema debe calcular y mostrar el cambio de valor de cada activo en la cartera, indicando ganancias (en verde) y pérdidas (en rojo) con cambio porcentual.

**Actor:** Sistema  
**Prioridad:** Media

**Justificación de prioridad:**  
Proporciona feedback visual inmediato sobre el desempeño de cada inversión, mejorando la experiencia educativa del simulador.

---

#### Historia de usuario 1

**Requerimientos relacionados:** RF-02, RF-03

> Como **usuario del simulador**,  
> quiero **navegar entre las diferentes secciones del sistema y visualizar el estado de mi cartera**,  
> para **entender rápidamente mi situación y operar de forma más cómoda**.

**Criterios de aceptación:**

- El sistema presenta un sidebar con las secciones: Cartera, Operar, Historial.
- La sección activa se identifica visualmente.
- La cartera muestra saldo, valor del portafolio, cantidad de posiciones y operaciones.
- La navegación funciona correctamente en desktop, tablet y móvil.
- No se afecta la funcionalidad existente.

#### Historia de usuario 2

**Requerimiento relacionado:** RF-04

> Como **sistema**,  
> quiero **validar que las operaciones de compra cumplan con las restricciones de saldo y cantidades**,  
> para **mantener la integridad del modelo financiero y evitar operaciones inconsistentes**.

**Criterios de aceptación:**

- El usuario puede ingresar la cantidad de activo a comprar.
- El sistema valida que el saldo disponible sea suficiente.
- Al confirmar, la operación se registra y el saldo se actualiza.
- El activo comprado aparece en la cartera.
- Se muestra un mensaje de éxito tras la operación.

#### Historia de usuario 3

**Requerimiento relacionado:** RF-05

> Como **sistema**,  
> quiero **validar que el usuario posee la cantidad de activo que desea vender**,  
> para **garantizar la consistencia del portafolio y evitar ventas de activos no poseídos**.

**Criterios de aceptación:**

- El usuario accede a la lista de activos en cartera.
- Puede seleccionar un activo y especificar la cantidad a vender.
- El sistema valida que posea la cantidad especificada.
- La venta se ejecuta y el saldo se incrementa.
- El activo se actualiza o se elimina si la cantidad vendida es igual a la poseída.

#### Historia de usuario 4

**Requerimiento relacionado:** RF-06

> Como **sistema**,  
> quiero **mostrar la cartera actual con valores actualizados de todos los activos**,  
> para **permitir al usuario monitorear su portafolio en tiempo real y facilitar decisiones de inversión informadas**.

**Criterios de aceptación:**

- La cartera muestra todos los activos poseídos.
- Cada activo indica cantidad, precio unitario y valor total.
- Se calcula y muestra el valor total del portafolio.
- La información se actualiza en tiempo real.
- La vista es responsiva en todos los dispositivos.

#### Historia de usuario 5

**Requerimiento relacionado:** RF-07

> Como **sistema**,  
> quiero **mantener y mostrar un registro completo de todas las operaciones realizadas**,  
> para **permitir al usuario auditar sus decisiones de inversión y hacer seguimiento de su historial**.

**Criterios de aceptación:**

- Se lista todas las operaciones realizadas (compras y ventas).
- Cada registro muestra: tipo, activo, cantidad, precio y fecha.
- El historial está ordenado cronológicamente (más reciente primero).
- Se puede visualizar completo sin pérdida de información.
- El historial se mantiene disponible incluso después de cerrar sesión.

#### Historia de usuario 6

**Requerimiento relacionado:** RF-08

> Como **sistema**,  
> quiero **calcular y mostrar el cambio de valor de cada activo con indicadores visuales**,  
> para **proporcionar feedback visual inmediato sobre el desempeño de cada inversión y mejorar la experiencia educativa**.

**Criterios de aceptación:**

- La cartera muestra el precio actual de cada activo.
- Se indica el cambio porcentual desde la compra.
- Los cambios se actualizan automáticamente.
- Se visualiza diferenciación visual entre ganancias (verde) y pérdidas (rojo).
- La precisión es de al menos 2 decimales en moneda local.

#### Historia de usuario 7

**Requerimientos relacionados:** RF-02, RF-03

> Como **usuario principiante**,  
> quiero **navegar y operar en el sistema de forma clara y sencilla**,  
> para **aprender a usar el simulador sin dificultades y sin necesidad de documentación externa**.

**Criterios de aceptación:**

- La interfaz presenta un sidebar intuitivo con etiquetas claras.
- Los botones principales están claramente identificados.
- La navegación es consistente en todas las secciones.
- Existen mensajes claros de confirmación tras operaciones.
- El diseño es responsive en dispositivos móviles, tablets y desktops.

---

## Casos de uso

A continuación se detallan los casos de uso asociados al requerimiento RF-02, enfocados en la navegación y visualización de información dentro del simulador.

---

### Use Case 1

**Identificador:** CU-01  
**Nombre:** Navegar entre secciones del simulador  
**Requerimiento relacionado:** RF-02

**Descripción:**  
El usuario navega por las distintas secciones del simulador.

**Actores:**

- Usuario del simulador

**Precondiciones:**

- El usuario accedió al simulador correctamente.

**Post condiciones:**

- La sección seleccionada queda visible.
- El tab activo queda marcado visualmente.

#### Secuencia normal

| #   | Acción (actor)                    | Reacción (sistema)                            |
| --- | --------------------------------- | --------------------------------------------- |
| 1   | El usuario ingresa al simulador   | El sistema muestra la interfaz con el sidebar |
| 2   | El usuario selecciona una sección | El sistema muestra la sección correspondiente |

#### Secuencia alternativa

| #   | Acción (actor)                            | Reacción (sistema)                  |
| --- | ----------------------------------------- | ----------------------------------- |
| 2.1 | El usuario selecciona una opción inválida | El sistema mantiene la vista actual |

---

### Use Case 2

**Identificador:** CU-02  
**Nombre:** Visualizar cartera de cuenta  
**Requerimiento relacionado:** RF-03

**Descripción:**  
El usuario consulta un resumen del estado de su cuenta.

**Actores:**

- Usuario del simulador

**Precondiciones:**

- La cuenta está inicializada.

**Post condiciones:**

- La cartera muestra métricas actualizadas.

#### Secuencia normal

| #   | Acción (actor)                    | Reacción (sistema)                       |
| --- | --------------------------------- | ---------------------------------------- |
| 1   | El usuario accede a Cartera       | El sistema muestra saldo y métricas      |
| 2   | El usuario observa la información | El sistema presenta los valores actuales |

---

### Use Case 3

**Identificador:** CU-03  
**Nombre:** Realizar compra de activo  
**Requerimiento relacionado:** RF-04

**Descripción:**  
El usuario realiza una compra de un activo disponible en el simulador.

**Actores:**

- Usuario del simulador

**Precondiciones:**

- El usuario tiene saldo suficiente.

**Post condiciones:**

- La operación queda registrada.
- El saldo se actualiza.

#### Secuencia normal

| #   | Acción (actor)                     | Reacción (sistema)               |
| --- | ---------------------------------- | -------------------------------- |
| 1   | El usuario accede a Operar         | El sistema muestra el formulario |
| 2   | El usuario ingresa cantidad válida | El sistema valida la operación   |
| 3   | El usuario confirma la compra      | El sistema registra la compra    |

---

### Use Case 4

**Identificador:** CU-04  
**Nombre:** Realizar venta de activo  
**Requerimiento relacionado:** RF-05

**Descripción:**  
El usuario vende un activo que posee.

**Actores:**

- Usuario del simulador

**Precondiciones:**

- El usuario posee el activo.

**Post condiciones:**

- El saldo se incrementa.
- La venta queda registrada.

#### Secuencia normal

| #   | Acción (actor)                 | Reacción (sistema)              |
| --- | ------------------------------ | ------------------------------- |
| 1   | El usuario accede a la Cartera | El sistema muestra los activos  |
| 2   | El usuario selecciona vender   | El sistema procesa la operación |

---

### Use Case 5

**Identificador:** CU-05  
**Nombre:** Visualizar cartera de activos  
**Requerimiento relacionado:** RF-06

**Descripción:**  
El usuario consulta los activos que posee.

**Actores:**

- Usuario del simulador

**Precondiciones:**

- El usuario tiene una cuenta activa.

**Post condiciones:**

- La cartera se muestra actualizada.

---

### Use Case 6

**Identificador:** CU-06  
**Nombre:** Consultar historial de operaciones  
**Requerimiento relacionado:** RF-07

**Descripción:**  
El usuario visualiza las operaciones realizadas anteriormente.

**Actores:**

- Usuario del simulador

**Precondiciones:**

- Existen operaciones registradas.

**Post condiciones:**

- El historial se muestra correctamente.

#### Secuencia normal

| #   | Acción (actor)                | Reacción (sistema)                                         |
| --- | ----------------------------- | ---------------------------------------------------------- |
| 1   | El usuario accede a Historial | El sistema muestra las operaciones registradas             |
| 2   | El usuario observa detalles   | El sistema presenta tipo, activo, cantidad, precio y fecha |

#### Secuencia alternativa

| #   | Acción (actor)         | Reacción (sistema)                        |
| --- | ---------------------- | ----------------------------------------- |
| 1.1 | No existen operaciones | El sistema muestra un mensaje informativo |

---

### Use Case 7

**Identificador:** CU-07  
**Nombre:** Visualizar cambios de valor de activos  
**Requerimiento relacionado:** RF-08

**Descripción:**  
El usuario consulta el cambio de valor de sus activos.

**Actores:**

- Usuario del simulador

**Precondiciones:**

- El usuario tiene activos en su cartera.
- Los precios están disponibles y actualizados.

**Post condiciones:**

- Se muestra el cambio de valor de cada activo.
- La información está disponible para el usuario.

#### Secuencia normal

| #   | Acción (actor)                          | Reacción (sistema)                                                    |
| --- | --------------------------------------- | --------------------------------------------------------------------- |
| 1   | El usuario accede a Cartera             | El sistema muestra los activos poseídos                               |
| 2   | El usuario visualiza cambios            | El sistema presenta precio actual, cambio porcentual y visual (color) |
| 3   | El usuario monitorea ganancias/pérdidas | El sistema actualiza los valores en tiempo real                       |

#### Secuencia alternativa

| #   | Acción (actor)         | Reacción (sistema)                               |
| --- | ---------------------- | ------------------------------------------------ |
| 2.1 | El activo ganó valor   | El sistema muestra en verde con símbolo positivo |
| 2.2 | El activo perdió valor | El sistema muestra en rojo con símbolo negativo  |

---

## Implementación

La implementación se realizó manteniendo la separación entre dominio e interfaz:

- **Dominio:** no se modificaron las clases Account, Position ni Asset.
- **Interfaz:** se realizaron cambios en trade.html, style.css y ajustes mínimos en trade.js`.

Se reorganizó la estructura HTML, se incorporaron variables CSS y se ajustó el JavaScript para manejar la navegación y la actualización de la cartera.

### Proceso de implementación

El proceso de implementación siguió un orden lógico que garantizó la calidad y estabilidad del código:

1. **Análisis de requisitos UI:** Se evaluó la interfaz existente para identificar puntos de mejora en navegación y accesibilidad. Se definieron los componentes necesarios (sidebar, tabs, cartera) basados en los casos de uso especificados.

2. **Restructuración del HTML:** Se reorganizó la estructura de `trade.html`, creando un layout con navbar minimalista, sidebar lateral fijo y área de contenido principal. Se preservaron todos los IDs críticos requeridos por `trade.js` para evitar regresiones.

3. **Implementación de la cartera:** Se consolidaron las métricas principales de cuenta (saldo, valor de portafolio, cantidad de posiciones, cantidad de operaciones) en una sección de estadísticas clara y visual usando stat-cards.

4. **Sistema de navegación por tabs:** Se implementó la navegación entre secciones (Cartera, Operar, Historial) mediante tabs controlados con JavaScript. Cada tab mantiene su estado activo visualmente diferenciado.

5. **Diseño responsivo:** Se aplicaron media queries en puntos de quiebre específicos asegurando que el layout se adapta correctamente desde 320px hasta 2560px (pantallas ultra-wide).

6. **Implementación de variables CSS:** Se creó un sistema de variables CSS en :root para colores, espaciado y tipografía, permitiendo cambios globales y facilitando futuros temas alternativos (ej: dark mode).

7. **Validación y testing:** Se ejecutó ESLint para garantizar cumplimiento de estándares, se validaron todos los IDs en DevTools, y se testeó la funcionalidad en múltiples navegadores y resoluciones.

### Criterios de calidad aplicados

Durante la implementación se siguieron criterios de calidad específicos:

- **Separación de responsabilidades:** La lógica de dominio (`Account.js`, `Position.js`, `Asset.js`) se mantuvo completamente aislada de los cambios de presentación, facilitando mantenimiento y testing.

- **Legibilidad del código:** Se utilizaron nombres descriptivos en clases CSS (ej: `sidebar-tab`, `stat-card`, `tab-section`) y variables JavaScript significativas para claridad del código.

- **Convenciones de nombres:** Se aplicó camelCase en JavaScript, kebab-case en CSS y IDs descriptivos basados en su función (ej: `portfolio-value-card`, `trades-count`).

- **Reutilización de estilos:** Se implementó un sistema de variables CSS que elimina duplicación, permitiendo cambios consistentes globales sin repetir valores.

- **Uso de Bootstrap 5:** Se aprovechó el framework para componentes base (botones, alertas, layout utilities) asegurando consistencia y reduciendo CSS personalizado innecesario.

- **Cambios acotados:** Todas las modificaciones se limitaron a la capa de presentación, evitando cambios en la lógica de negocio que hubieran requerido modificar tests existentes.

---

## Análisis estático de código (ESLint)

Se utilizó ESLint como herramienta de análisis estático para garantizar la calidad y consistencia del código. ESLint permite identificar problemas de estilo, errores potenciales y violaciones de estándares sin ejecutar el código, facilitando la detección temprana de inconsistencias.

Para esta segunda instancia, se ejecutó ESLint sobre el directorio `src/` incluyendo todos los archivos de JavaScript. La ejecución se realizó mediante el comando configurado en `package.json` (`npm run lint`), que ejecuta el analizador con reglas preconfiguradas basadas en estándares comunitarios.

**Resultado de la ejecución:** La validación finalizó correctamente sin reportar errores ni warnings, confirmando que el código cumple con los estándares de calidad establecidos. Esto valida:

- Corrección sintáctica del código JavaScript.
- Cumplimiento de convenciones de nomenclatura (camelCase, nombres descriptivos).
- Ausencia de variables no utilizadas.
- Consistencia en indentación y formato.
- No hay prácticas desaconsejadas o antipatrones detectados. El código evita el uso de `var` (utiliza `let` y `const` apropiadamente), no presenta funciones excesivamente largas, mantiene responsabilidades claras en cada módulo, y utiliza estructuras de control simples sin anidamientos excesivos. Además, se respetan los principios de modularidad separando correctamente el dominio de la interfaz.

![imagen de esLint con 0 errores y 0 warnings](imagen.png)

(no dice nada ya que cuando ejecutas eslint y no hay errores ni nada tarda unos segundos y no te devuelve nada)

## Interfaz de usuario

### Usabilidad

La usabilidad en el simulador de trading de criptomonedas se implementó considerando principios de diseño centrado en el usuario. La interfaz rediseñada incorpora:

- **Navegación intuitiva mediante sidebar:** Los usuarios pueden acceder a todas las secciones principales (Cartera, Operar, Historial) desde un menú lateral siempre visible, reduciendo la carga cognitiva.

- **Cartera consolidada:** Se presenta un resumen visual del estado de la cuenta con métricas clave (saldo disponible, valor del portafolio, cantidad de posiciones, cantidad de operaciones) de forma clara y jerarquizada.

- **Flujos de operación simplificados:** Los formularios de compra y venta están estructurados de manera secuencial y directa, permitiendo al usuario completar operaciones en pocos pasos.

- **Feedback visual inmediato:** Tras cada operación, el sistema proporciona confirmaciones visuales (cambios de color, actualizaciones de valores) permitiendo que el usuario comprenda el resultado de sus acciones sin ambigüedad.

- **Consistencia visual:** El uso de Bootstrap 5 y variables CSS aseguran que todos los componentes sigan un lenguaje visual consistente, facilitando el aprendizaje de la interfaz.

- **Diseño responsivo:** La interfaz se adapta a diferentes tamaños de pantalla (móvil, tablet, desktop), permitiendo que los usuarios operen desde cualquier dispositivo sin pérdida de funcionalidad.

#### Heurísticas de Nielsen aplicadas

Las Heurísticas de Nielsen son 10 principios fundamentales para diseño de interfaz de usuario. En el desarrollo de esta segunda instancia se aplicaron las siguientes:

1. **Visibilidad del estado del sistema:** La cartera muestra en tiempo real el saldo disponible, valor del portafolio, cantidad de posiciones y operaciones realizadas. El usuario siempre sabe su estado financiero actual sin necesidad de acciones adicionales.

2. **Concordancia entre el sistema y el mundo real:** El lenguaje utilizado en la interfaz (Cartera, Operar, Historial) refleja conceptos familiares para usuarios de sistemas financieros. Los términos "compra", "venta", "portafolio" son estándar en trading.

3. **Control del usuario y libertad:** Los usuarios pueden navegar libremente entre secciones mediante el sidebar. Las operaciones incluyen botones de confirmación y la posibilidad de cancelar, permitiendo que el usuario mantenga el control.

4. **Consistencia y estándares:** Se utiliza Bootstrap 5 para asegurar componentes consistentes. Las convenciones de nombres (botones, colores, espaciado) siguen patrones estándar de diseño web, facilitando que usuarios comprendan la interfaz sin entrenamiento adicional.

5. **Prevención de errores:** Los formularios incluyen validación de datos antes de procesar operaciones. El sistema previene compras sin saldo suficiente y ventas de activos no poseídos mediante validaciones en JavaScript.

6. **Reconocimiento antes que recuerdo:** El sidebar siempre visible permite que los usuarios reconozcan opciones disponibles sin necesidad de recordarlas. Las etiquetas son descriptivas y los iconos visuales apoyan la identificación.

7. **Flexibilidad y eficiencia de uso:** Usuarios experimentados pueden operar rápidamente mediante accesos directos. El diseño permite tanto operaciones paso-a-paso para principiantes como flujos ágiles para usuarios avanzados.

8. **Diseño estético y minimalista:** La interfaz elimina elementos innecesarios, enfocando la atención en información crítica. El uso de tarjetas (stat-cards) para métricas principales proporciona una presentación visual limpia y profesional.

9. **Ayudar a usuarios a reconocer, diagnosticar y recuperarse de errores:** El sistema proporciona mensajes de error claros (ej: "Saldo insuficiente") que indican el problema y, implícitamente, la solución. Los validadores previenen que se llegue a estados de error críticos.

10. **Ayuda y documentación:** Aunque el sistema está diseñado para ser intuitivo, cada sección cuenta con etiquetas y nombres descriptivos que sirven como guía contextual. Los botones tienen labels claros que indican su función ("Comprar", "Vender"), y la cartera presenta las métricas con nombres autoexplicativos que no requieren consultar documentación externa para comprender su significado.

> **Nota:** Las heurísticas descritas se evidencian visualmente en la interfaz implementada. Se pueden observar ejemplos concretos en las capturas de pantalla incluidas en la sección de Accesibilidad (validación con WAVE) y a lo largo del documento, donde se muestra el sidebar de navegación, la cartera consolidada, y los formularios de operación que implementan estas mejores prácticas de diseño.

### Accesibilidad

La accesibilidad es un aspecto fundamental que garantiza que todos los usuarios, incluyendo aquellos con discapacidades, puedan utilizar el simulador de manera efectiva.

Implementaciones de accesibilidad en el proyecto:

- **Estructura HTML semántica:** Se utilizan etiquetas semánticas (`<nav>`, `<main>`, `<section>`) que permite a lectores de pantalla interpretar correctamente la estructura de la página.

- **Atributos ARIA:** Se implementan atributos de Accessible Rich Internet Applications para describir elementos complejos y mejorar la navegación con tecnologías asistidas.

- **Contraste de colores:** Los textos y elementos interactivos cumplen con los estándares de contraste WCAG AA, asegurando legibilidad para usuarios con baja visión o daltonismo.

- **Etiquetas descriptivas:** Los campos de formulario incluyen labels claros asociados con sus inputs, facilitando la identificación de campos para usuarios que utilizan lectores de pantalla.

- **Navegación por teclado:** Todos los elementos interactivos (botones, links, campos) son accesibles mediante navegación con teclado, permitiendo que usuarios que no pueden utilizar mouse operen el sistema.

- **Textos alternativos:** Se proporcionan descripciones alternativas para elementos visuales, permitiendo que usuarios ciegos comprendan el contenido visual.

#### Estándar de accesibilidad: WCAG 2.1 Nivel AA

Se siguió el estándar **WCAG 2.1 (Web Content Accessibility Guidelines) Nivel AA**, que es el estándar internacionalmente reconocido y recomendado para accesibilidad web. Este estándar fue especificado en el curso de Fundamentos de Ingeniería de Software y proporciona directrices detalladas en cuatro pilares:

- **Perceptible:** La información y componentes de la interfaz deben ser perceptibles a todos los usuarios. Esto incluye alternativas de texto para imágenes, contenido que no dependa solo del color, y subtítulos para multimedia.

- **Operable:** Los usuarios deben poder navegar y operar la interfaz mediante teclado, ratón o tecnologías asistivas. Los componentes deben ser accesibles y predecibles.

- **Comprensible:** El contenido debe ser legible y comprensible, con etiquetas claras, instrucciones simples y validación de errores que facilite la corrección.

- **Robusto:** La interfaz debe ser compatible con tecnologías asistivas actuales y futuras, utilizando HTML semántico y atributos ARIA correctamente implementados.

El nivel AA es el estándar de oro de la industria, requerido por legislación en muchos países y asegurado por las prácticas implementadas en la interfaz del simulador.

#### Validación con WAVE

Se utilizó **WAVE (Web Accessibility Evaluation Tool)**, herramienta de evaluación de accesibilidad, para validar que la interfaz cumple con los estándares WCAG 2.1 AA.

WAVE analiza automáticamente la estructura HTML, contraste de colores, atributos ARIA y otras características de accesibilidad, reportando:

- **Errores:** Problemas que impiden el acceso a usuarios con discapacidades.
- **Advertencias:** Potenciales problemas que requieren revisión manual.
- **Características:** Elementos de accesibilidad implementados correctamente.

**Resultado de la validación:** La interfaz del simulador fue evaluada sin reportar errores ni advertencias críticas en WAVE, confirmando cumplimiento con WCAG 2.1 AA.

**Capturas de Wave 0/0**

![Pagina 1](image-2.png)
![Pagina 2](image-3.png)
![Pagina 3](image-4.png)
![Pagina 4](image-5.png)
![Pagina 5](image-6.png)

### Beneficios de la accesibilidad

Implementar accesibilidad en el simulador de trading proporciona múltiples beneficios:

1. **Inclusión social:** Permite que personas con discapacidades visuales, motoras o cognitivas accedan al sistema, eliminando barreras digitales y promoviendo inclusión.

2. **Ampliación del mercado:** Un sistema accesible puede ser utilizado por un público más amplio, incluyendo personas con discapacidades permanentes y usuarios en situaciones temporales (personas con lesiones, usuarios en ambientes ruidosos, etc.).

3. **Mejor experiencia para todos:** Las prácticas de accesibilidad mejoran la experiencia de todos los usuarios. Por ejemplo, la navegación por teclado es útil también para usuarios power-users que prefieren no utilizar mouse.

4. **Cumplimiento normativo:** La accesibilidad es requerida por leyes en muchos países. Implementarla desde el inicio evita problemas legales futuros.

5. **Mejora de usabilidad general:** Las prácticas de accesibilidad frecuentemente mejoran la usabilidad para todos. Textos descriptivos, estructura clara y navegación robusta benefician a todos los usuarios.

6. **Mejor SEO:** Los buscadores valoran las prácticas de accesibilidad. Una estructura HTML semántica y textos descriptivos mejoran el posicionamiento en resultados de búsqueda.

7. **Facilita mantenimiento:** Código accesible es típicamente más estructurado y mantenible, reduciendo costos de desarrollo futuro.

### Cómo usabilidad y accesibilidad mejoran la experiencia del usuario

La combinación de usabilidad y accesibilidad crea una experiencia de usuario superior:

- **Eficiencia aumentada:** Usuarios pueden completar operaciones de inversión rápidamente gracias a flujos simplificados (usabilidad) que funcionan en cualquier contexto y con cualquier tecnología (accesibilidad).

- **Confianza incrementada:** La claridad visual y el feedback inmediato (usabilidad) combinados con la predictibilidad de la navegación por teclado (accesibilidad) generan confianza en el usuario de que el sistema funcionará como espera.

- **Reducción de errores:** Interfaces claras y formularios bien estructurados (usabilidad) con validaciones accesibles (accesibilidad) reducen la probabilidad de que los usuarios cometan errores operacionales.

- **Satisfacción del usuario:** Un sistema que es fácil de usar (usabilidad) e inclusivo (accesibilidad) genera satisfacción independientemente del perfil del usuario, mejorando la retención.

- **Universalidad de acceso:** La accesibilidad garantiza que cualquier usuario pueda beneficiarse de la buena usabilidad del sistema, sin importar sus capacidades o contexto de uso.

---

## Testing unitario

**Archivos de pruebas y cambios realizados:** Para asegurar cobertura completa tras el rediseño de la interfaz, se ampliaron los tests de la capa de dominio ubicados en src/domain/test/:

- account.test.js: se agregaron casos para validar errores por activo no seleccionado, cantidad inválida y saldo insuficiente; además, se cubrió la rama de acumulación de una posición existente mediante applyBuy() y el registro del trade correspondiente.
- position.test.js: se añadieron casos que ejercen las validaciones de getPnL() (posición mal inicializada), applyBuy() (cantidad/precio > 0) y applySell() (cantidad válida y no mayor a la disponible), incluyendo escenarios de error y éxito.
- asset.test.js, country.test.js, countrylist.test.js: se mantuvieron y re-ejecutaron sin cambios funcionales.

**Resultados:** 28 tests pasando con **100% de coverage**. Comando utilizado para la ejecución:

```
npm test -- --coverage

```

**Beneficios del testing automático:**

- Detecta regresiones de forma temprana al cambiar la interfaz sin tocar la lógica de negocio.
- Documenta el comportamiento esperado de las clases de dominio, facilitando refactors futuros.
- Acelera el ciclo de feedback: una sola ejecución confirma integridad de la capa de dominio.
- Eleva la confianza al desplegar cambios de UI sabiendo que la lógica financiera sigue intacta.

![Captura de el test pasado al 100 prociento](image-7.png)

## Testing exploratorio

El testing exploratorio realizado en esta segunda instancia se documenta detalladamente en el archivo informe_testing_instancia.md, donde se presentan escenarios de prueba, casos de uso evaluados, y resultados de validación de la interfaz rediseñada.

## Reflexión

### Aprendizajes principales

Esta segunda instancia fue significativamente diferente a la primera. Mientras que en la primera instancia trabajé en la lógica de negocio (las clases `Account`, `Position`, `Asset`), en esta segunda me enfrenté a un desafío completamente distinto: mejorar la experiencia del usuario sin tocar la funcionalidad existente.

**Lo más valioso que aprendí fue entender que la separación de responsabilidades no es solo un concepto teórico.** Durante la primera instancia, cuando implementé `Account.js`, `Position.js` y `Asset.js`, simplemente seguí las buenas prácticas. Pero en esta segunda instancia, cuando tuve que rediseñar la interfaz sin modificar esas clases, realmente comprendí el valor de haberlas escrito de forma independiente. Si hubiera mezclado lógica de negocio con presentación en la primera instancia, esta segunda instancia hubiera sido mucho más compleja y riesgosa.

### Desafíos enfrentados

El rediseño de la interfaz presentó desafíos inesperados:

1. **Mantener la retrocompatibilidad:** Los IDs y funciones en JavaScript tenían dependencias específicas. Cambiar la estructura HTML requería cuidado extremo para no romper `trade.js`. Esto me enseñó que el código heredado merece respeto—incluso código que escribí semanas antes.

2. **Equilibrio entre usabilidad y accesibilidad:** Pensé que eran lo mismo. No lo son. Una interfaz puede ser usable para alguien sin discapacidades pero completamente inaccesible para alguien que usa un lector de pantalla. Aprender sobre WCAG 2.1 y las Heurísticas de Nielsen me mostró que diseñar para todos requiere conocimiento específico y deliberación.

3. **Validación automática con ESLint:** Al principio, los 1536 problemas reportados me abrumaron. Pero aplicar `--fix` automáticamente y luego resolver manualmente los casos restantes me enseñó a valorar herramientas automáticas. ESLint no reemplaza el pensamiento crítico, pero es un segundo par de ojos extremadamente útil.

### Cambios en mi perspectiva

Empecé este proyecto pensando que "un programa funciona o no funciona." Ahora veo que existen muchas dimensiones de calidad:

- **Usabilidad:** ¿Pueden los usuarios hacer lo que necesitan?
- **Accesibilidad:** ¿Pueden _todos_ los usuarios hacer lo que necesitan?
- **Mantenibilidad:** ¿Puede otro desarrollador (o yo en el futuro) comprender y modificar el código?
- **Eficiencia:** ¿El código es rápido y eficiente?
- **Documentación:** ¿Está clara la intención y decisiones técnicas?

En la primera instancia, me enfoqué principalmente en funcionalidad y mantenibilidad. En esta segunda instancia, agregué usabilidad y accesibilidad a esa lista. Estas dimensiones frecuentemente están en tensión mejorar accesibilidad puede hacer el código más complejo, por ejemplo y aprender a navegar esas tensiones es parte importante de ser ingeniero de software.

### Reflexión sobre el proceso de ingeniería

Trabajar iterativamente (primera instancia → segunda instancia) me mostró algo importante: las decisiones tempranas tienen consecuencias duraderas. Si en la primera instancia hubiera escrito la interfaz de forma más accesible, esta segunda instancia hubiera sido más simple. Pero al mismo tiempo, no hubiera aprendido tanto sobre por qué la accesibilidad es importante.

El proceso de esta segunda instancia—especificar requisitos claros, dividir el trabajo en casos de uso pequeños, implementar incrementalmente, validar con herramientas automáticas, documentar decisiones—es exactamente lo que se describe en cualquier libro sobre Ingeniería de Software. Pero experimentarlo en un proyecto real, incluso uno académico pequeño, hace una diferencia enorme en la comprensión.

### Conclusión

Esta segunda instancia no fue solo sobre agregar una pagina bonita. Fue sobre entender que la ingeniería de software tiene múltiples dimensiones, que las herramientas automáticas son aliadas (no enemigos), y que escribir código de calidad requiere disciplina en muchos aspectos: separación de responsabilidades, consideración de usuarios reales, adherencia a estándares, y documentación clara.

Si pudiera volver a empezar la primera instancia, haría cosas diferentes. Pero no me arrepiento de las decisiones que tomé, porque las consecuencias de esas decisiones son parte de lo que estoy aprendiendo ahora.

---

## Herramientas utilizadas

### Herramientas del curso

- **Git / GitHub:** Control de versiones para rastrear cambios incremental y mantener historial de commits.
- **ESLint:** Análisis estático de código para validar cumplimiento de estándares y detectar potenciales errores.
- **Bootstrap 5:** Framework CSS para componentes responsivos y consistentes sin necesidad de CSS personalizado excesivo.

### Herramientas adicionales fuera del curso

#### IA generativa

Se utilizó **IA generativa** como herramienta auxiliar en esta segunda instancia, primordialmente para:

1. **Redacción y estructura del informe:** La IA fue utilizada para mejorar la claridad y académicidad de secciones como Reflexión, Especificación e Interfaz de usuario, manteniendo el contenido técnico preciso.

2. **Revisión conceptual:** Para secciones sobre Heurísticas de Nielsen y estándares WCAG, se solicitó a la IA que explicara conceptos, que fueron luego adaptados al contexto específico del simulador.

3. **Apoyo en compra/venta de cripto:** La IA ayudó a enumerar y revisar validaciones y flujos para las funciones de compra y venta (saldo suficiente, cantidades válidas, confirmaciones y mensajes de error), que luego fueron implementadas manualmente en la capa de interfaz.

**Fundamentación de uso:**

- **No afecta contenido técnico:** Toda decisión técnica, código, estructura de clases y funcionalidad fue exclusivamente desarrollada durante la primera y segunda instancia. La IA no participó en decisiones del trabajo.

- **Mejora de presentación:** El informe es un documento que será evaluado en un curso académico. Mejorar la presentación mediante herramientas de escritura es legítimo, siempre que el contenido técnico sea auténtico (lo cual es el caso).

- **Aprendizaje mejorado:** Al utilizar IA como herramienta para revisar explicaciones conceptuales, en realidad profundizó mi comprensión de temas como WCAG y Heurísticas de Nielsen.

- **Transparencia:** Esta herramienta externa es explícitamente mencionada en el informe y documentada aquí, cumpliendo con estándares académicos de honestidad intelectual.
