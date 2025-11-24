# Informe Académico 1

## Repositorio Git

- Explicar cómo organizaron el repositorio.
- Describir la estrategia de branches usada (ej: main, dev, feature/...).
- Incluir pautas de commits (ej: conventional commits).
- Referenciar el README: qué contiene (objetivos, instrucciones de instalación, etc.).
- Evidencia (capturas o enlaces) de la estructura.

---

- El repositorio lo extrajimos de Aulas, donde primero creamos el proyecto con el nombre “PROYECTO-SEOANE-SEOANE”. Luego abrimos Visual Studio Code y lo clonamos utilizando el comando “git clone”, lo que nos permitió empezar a trabajar en el repositorio.
  El proyecto cuenta con dos carpetas principales, la carpeta “docs” donde contiene la documentación del proyecto, incluyendo los archivos donde se registran los avances, pruebas y resultados de cada etapa. Y por otro lado, la carpeta src donde contiene el código del sistema, dividida en dos subcarpetas: “domain” destinada a la lógica principal, y interface, que gestiona la parte visual e interacción con el usuario.
  Respecto a la estrategia de branches, se implementó Git Flow, donde la rama main almacena la versión estable del proyecto, mientras que dev funciona como rama de integración para las nuevas funcionalidades, donde se crean ramas feature/, utilizadas para desarrollar tareas o mejoras puntuales sin afectar el resto del código.
  En cuanto a las pautas de commits, se aplicó la convención Conventional Commits, que estandariza los mensajes de cada cambio realizado utilizando sus respectivos prefijos como ,por ejemplo:
  -feat: para nuevas funcionalidades.
  -fix: para correcciones de errores.
  -docs: para cambios en documentación.
  -refactor: para mejoras en el código sin alterar su comportamiento.
  En el archivo README.md se ve primero la parte de documentación del proyecto, donde se explican los objetivos generales y se indica que toda la información se encuentra en la carpeta docs, la cual contiene los informes informe_1, informe_2 e informe_testing.
  Luego tenemos la parte de estructura del proyecto, donde se detalla que la carpeta docs reúne la documentación, mientras que src contiene el código fuente dividido en domain, que desarrolla la lógica del negocio y las pruebas, e interface, encargada de la interfaz de usuario y la presentación. También se mencionan los archivos package.json, que gestiona las dependencias e instalación del entorno, y eslint.config.js, que mantiene el código limpio y ordenado.

## Investigación

- Métodos de investigación utilizados: entrevistas, encuestas, análisis documental, ingeniería reversa, personas de usuario, etc.
- Presentar los hallazgos clave que fundamentan el proyecto.
- Justificar por qué la investigación respalda las decisiones de requisitos.
- Mostrar que fue exhaustiva (varias fuentes, más de un método).

---

- Métodos de investigación utilizados — qué hicimos y para qué

- Aplicamos un enfoque mixto: entrevistas semiestructuradas (perfiles principiante, intermedio y avanzado) para captar miedos, expectativas y definición de “éxito”; encuesta breve (9 preguntas) para priorizar funcionalidades del MVP y validar preferencias (modo simulado, pantallas críticas, tiempos de respuesta); ingeniería reversa liviana para desarmar el flujo de compra/venta en pasos claros; y personas de usuario para guiar lenguaje, prioridades y criterios de evaluación.

**¿Que obtuvimos de la entrevista?**

\*Matías explicó que su objetivo principal sería invertir y diversificar en acciones y bonos uruguayos desde el celular, buscando crecer su capital con claridad sobre riesgos y costos, y valorando comisiones bajas.

Dijo que preferiría empezar en modo simulado para probar sin riesgo, aunque le gustaría usar ambos modos en paralelo. En la verificación, aceptaría confirmaciones básicas y un test breve, siempre que no demore más de cinco minutos.

Antes de confirmar una operación, querría ver instrumento, cantidad, precio, comisiones, impuestos y saldo disponible, con una advertencia clara del riesgo. Aun en simulación, desea ver los costos reales estimados, con opción de más detalle.

Sobre la cartera, pidió datos clave, gráficos y opción de exportar a CSV, y en el historial, fechas, precios y costos asociados.
Considera aceptable una confirmación en 2 segundos y actualización de estado en menos de 10.

Sus tres funciones esenciales serían: órdenes simples con alertas, cartera con rendimiento y modo simulado que permita pasar a real fácilmente.

**Hallazgos clave — lo que aprendimos y por qué importa**

- (1) Registro corto y progresivo reduce abandono inicial.
- (2) Modo simulado con saldo virtual baja la barrera de entrada y permite aprender haciendo.
- (3) Lenguaje claro y ayudas en contexto superan a manuales largos.
- (4) Confirmación antes de ejecutar brinda seguridad y evita errores.
- (5) Cartera e historial legibles con precio promedio, cantidades, fechas y P&L básico.
- (6) Transparencia de costos hipotéticos aun en simulación (“si fuese real, cuánto pagaría”).
- (7) Multiplataforma y respuesta (móvil y notebook).

- Cómo la evidencia respalda decisiones

- Registros cortos, que los requisitos de registro/login en 2–3 pasos y formularios mínimos ya que segun las encuestas y los entrevistados se vuelve tedioso el hecho de que demores tanto para poder registrarte en una pagina de inversiones.

- Cuenta con saldo virtual y precios simulados, ya que Entrevistas señalan miedo a “perder todo”; encuesta confirma alta utilidad del modo simulado.

- Cartera basica + Historial detallado, La legibilidad de posiciones y el registro de transacciones son imprescindibles para aprender y para “ver claro qué tengo y cuánto gané/perdí”.

- Confirmación previa a ejecutar operaciones, La confirmación reduce errores y aumenta la confianza del usuario en el flujo de compra/venta.

- Transparencia de costos hipotéticos, Aunque sea un simulador o no, entender costos potenciales educa y gestiona expectativas realistas.

- Lenguaje claro + ayudas en contexto Eliminar jerga y ofrecer ayudas cortas en contexto reduce fricción cognitiva y acelera el aprendizaje.

- Exhaustividad

- Combinamos métodos cualitativos (entrevistas, personas), cuantitativos (encuesta) y análisis de flujo (ingeniería reversa). Las conclusiones convergen entre métodos: entrevistas y encuesta priorizan modo simulado, confirmación y claridad de lenguaje; el análisis documental asegura terminología local; y la ingeniería reversa ancla el MVP en pasos operables.

## RF & RNF (Requisitos Funcionales y No Funcionales)

Listar claramente los Requisitos Funcionales (RF): qué debe hacer el sistema.

Listar los Requisitos No Funcionales (RNF): calidad, seguridad, rendimiento, usabilidad, restricciones de dominio, etc.

Priorizar los requisitos (ej: MoSCoW, numeración).

Asegurarse de que estén completos y sin ambigüedad.

## Requisitos Funcionales (RF)

**ID:** #RF1  
**Título:** Autenticación de usuario  
**Descripción:** El sistema deberá permitir que el usuario se autentique ingresando su nombre de usuario y contraseña válidos.  
**Actor:** **Usuario**  
**Prioridad:** **Alta**  
**Fuente:** Entrevista con usuario final

---

**ID:** #RF2  
**Título:** Registro de nuevo usuario  
**Descripción:** El sistema deberá permitir el registro de nuevos usuarios completando los datos requeridos, como nombre, correo electrónico y contraseña.  
**Actor:** **Usuario**  
**Prioridad:** **Alta**  
**Fuente:** Entrevista con cliente

---

**ID:** #RF3  
**Título:** Gestión de información  
**Descripción:** El sistema deberá permitir que el usuario pueda visualizar, agregar, editar y eliminar información de los elementos del proyecto.  
**Actor:** **Usuario autenticado**  
**Prioridad:** **Media**  
**Fuente:** Entrevista con cliente

---

**ID:** #RF4  
**Título:** Listado de activos y precios  
**Descripción:** El sistema deberá permitir que el usuario visualice un listado de activos (acciones/bonos), con su precio actual (simulado o referencial) y un buscador por nombre/ticker.  
**Actor:** **Usuario autenticado**  
**Prioridad:** **Alta**  
**Fuente:** Encuesta a usuarios (preferencias de pantallas)

---

**ID:** #RF5  
**Título:** Compra/venta con pantalla de confirmación  
**Descripción:** El sistema deberá permitir iniciar una orden de compra o venta y mostrar una pantalla de confirmación con resumen (activo, cantidad, precio estimado, total e impacto en saldo/posiciones) antes de ejecutar.  
**Actor:** **Usuario autenticado**  
**Prioridad:** **Alta**  
**Fuente:** Entrevistas con usuarios (temor a equivocarse)

---

**ID:** #RF6  
**Título:** Cartera con P&L básico  
**Descripción:** El sistema deberá mostrar la cartera del usuario con cantidad por activo, precio promedio y ganancia/pérdida (P&L) básica por activo y total.  
**Actor:** **Usuario autenticado**  
**Prioridad:** **Alta**  
**Fuente:** Encuesta a usuarios

---

**ID:** #RF7  
**Título:** Historial de operaciones  
**Descripción:** El sistema deberá registrar y permitir visualizar un historial de operaciones con fecha, tipo (compra/venta), activo, cantidad, precio y total.  
**Actor:** **Usuario autenticado**  
**Prioridad:** **Alta**  
**Fuente:** Entrevista con cliente

---

**ID:** #RF8  
**Título:** Exportar historial a CSV  
**Descripción:** El sistema deberá permitir exportar el historial de operaciones a un archivo CSV para análisis externo.  
**Actor:** **Usuario autenticado**  
**Prioridad:** **Media**  
**Fuente:** Entrevistas con usuarios

---

**ID:** #RF9  
**Título:** Validaciones de saldo y tenencia  
**Descripción:** El sistema deberá validar, previo a ejecutar, que en compras exista saldo suficiente y en ventas exista tenencia suficiente del activo en la cuenta.  
**Actor:** **Sistema**  
**Prioridad:** **Alta**  
**Fuente:** Requerimientos de dominio (consistencia)

---

**ID:** #RF10  
**Título:** Costos/tributos hipotéticos  
**Descripción:** El sistema deberá calcular y mostrar, de forma informativa, comisiones y/o tributos hipotéticos aplicables en Uruguay, incluso en modo simulado, antes de confirmar la operación.  
**Actor:** **Usuario autenticado**  
**Prioridad:** **Media**  
**Fuente:** Encuesta (transparencia de costos)

---

**ID:** #RF11  
**Título:** Modo simulado con saldo virtual  
**Descripción:** El sistema deberá permitir operar en modo simulado con un saldo virtual configurable al crear la cuenta, sin afectar dinero real.  
**Actor:** **Usuario**  
**Prioridad:** **Alta**  
**Fuente:** Encuesta

---

**ID:** #RF12  
**Título:** Búsqueda y filtros de activos  
**Descripción:** El sistema deberá permitir buscar activos por nombre/ticker y filtrarlos por tipo (acción/bono) y mercado.  
**Actor:** **Usuario autenticado**  
**Prioridad:** **Media**  
**Fuente:** Entrevista del Usuario

---

## Requisitos No Funcionales (RNF)

**ID:** #RNF1  
**Título:** Tiempo de respuesta  
**Descripción:** El sistema deberá responder a cualquier solicitud del usuario en menos de 2 segundos bajo condiciones normales de carga.  
**Categoría:** Rendimiento  
**Prioridad:** **Media**  
**Fuente:** Entrevista con usuario

---

**ID:** #RNF2  
**Título:** Seguridad de autenticación  
**Descripción:** Las contraseñas deberán almacenarse de forma encriptada y el sistema deberá bloquear el acceso tras 5 intentos fallidos consecutivos.  
**Categoría:** Seguridad  
**Prioridad:** **Alta**  
**Fuente:** Entrevista con cliente

---

**ID:** #RNF4  
**Título:** Facilidad de uso  
**Descripción:** La interfaz deberá ser intuitiva, con un diseño claro y coherente, permitiendo que un usuario nuevo aprenda a usar el sistema en menos de 10 minutos sin ayuda externa.  
**Categoría:** Usabilidad  
**Prioridad:** **Media**  
**Fuente:** Observación de usuarios

---

**ID:** #RNF5  
**Título:** Disponibilidad del sistema  
**Descripción:** El sistema deberá estar disponible al menos 99% del tiempo durante el horario operativo establecido.  
**Categoría:** Fiabilidad  
**Prioridad:** **Alta**  
**Fuente:** Requerimiento del cliente

---

**ID:** #RNF6  
**Título:** Tiempos de confirmación y listado  
**Descripción:** La confirmación de una orden deberá completarse en ≤ 2 s y el listado de activos deberá cargarse en ≤ 1,5 s con hasta 1.000 registros.  
**Categoría:** Rendimiento  
**Prioridad:** **Alta**  
**Fuente:** Encuesta (tolerancia a tiempos)

---

**ID:** #RNF7  
**Título:** Lenguaje claro y ayudas en contexto  
**Descripción:** La interfaz deberá evitar jerga y ofrecer tooltips/glosario en términos clave (p. ej., P&L, precio promedio, comisión) accesibles en un clic.  
**Categoría:** Usabilidad  
**Prioridad:** **Alta**  
**Fuente:** Entrevistas (claridad de lenguaje)

---

**ID:** #RNF8  
**Título:** Responsividad y compatibilidad  
**Descripción:** La aplicación deberá ser responsive (≥360 px de ancho) y funcionar correctamente en versiones vigentes de Chrome, Firefox y Edge.  
**Categoría:** Portabilidad / Usabilidad  
**Prioridad:** **Alta**  
**Fuente:** Encuesta (dispositivo preferido)

---

**ID:** #RNF9  
**Título:** Auditoría y trazabilidad  
**Descripción:** Todas las ejecuciones de orden deberán quedar registradas con timestamp, usuario y detalles, permitiendo auditoría del flujo completo.  
**Categoría:** Fiabilidad / Seguridad  
**Prioridad:** **Media**  
**Fuente:** Análisis documental (trazabilidad)

---

**ID:** #RNF10  
**Título:** Protección de credenciales  
**Descripción:** Las contraseñas deberán almacenarse con algoritmo de hash seguro (bcrypt/argon2) y la comunicación deberá utilizar HTTPS/TLS.  
**Categoría:** Seguridad  
**Prioridad:** **Alta**  
**Fuente:** Buenas prácticas de seguridad

---

**ID:** #RNF11  
**Título:** Manejo de errores y mensajes  
**Descripción:** Ante errores de validación o sistema, se deberán mostrar mensajes claros, con causa y acción sugerida, sin exponer detalles sensibles.  
**Categoría:** Usabilidad / Fiabilidad  
**Prioridad:** **Media**  
**Fuente:** Entrevistas (confianza y control)

---

**ID:** #RNF12  
**Título:** Integridad de datos  
**Descripción:** Las operaciones deberán ser atómicas y consistentes; no se permitirá dejar saldos negativos ni posiciones inconsistentes por fallos parciales.  
**Categoría:** Fiabilidad  
**Prioridad:** **Alta**  
**Fuente:** Reglas de negocio (consistencia)

---

## User Stories & Use Cases

- _User Stories (US):_ Definidas con el formato Como \[actor] quiero \[acción] para \[beneficio].
- Incluir criterios _INVEST_ (independientes, negociables, valiosos, estimables, pequeños, testeables).
- Priorizar las US.
- _Use Cases (UC):_ Diagramas o descripciones con actores, escenarios principales y alternativos.

### Use Case 01

**Identificador:** UC-01  
**Nombre:** Colocar orden de compra/venta

**Descripción:** El usuario autenticado puede realizar una orden de compra o venta, confirmando antes de ejecutar la transacción.

**Actores:**

- Usuario autenticado

**Precondiciones:**

- Cuenta seleccionada (Simulado).
- Saldo/tenencia suficiente.
- Se asume sesión activa.

**Post condiciones:**

- Orden ejecutada y registrada en historial.
- Posiciones actualizadas.

**Secuencia normal**

| #   | Acción (actor)                                     | Reacción (sistema)                                                   |
| --- | -------------------------------------------------- | -------------------------------------------------------------------- |
| 1   | Usuario busca y selecciona un activo.              | Sistema muestra información del activo.                              |
| 2   | Usuario ingresa cantidad y precio límite opcional. | Sistema calcula total e impacto en saldo/posiciones.                 |
| 3   | —                                                  | Sistema muestra pantalla de confirmación con costos hipotéticos.     |
| 4   | Usuario confirma.                                  | Sistema valida saldo/tenencia, ejecuta y muestra resultado en ≤ 2 s. |

**Secuencia alternativa**

| #   | Acción (actor)                      | Reacción (sistema)                                              |
| --- | ----------------------------------- | --------------------------------------------------------------- |
| 4.1 | Saldo insuficiente.                 | Bloquear confirmación, mostrar mensaje claro y acción sugerida. |
| 4.2 | Tenencia insuficiente (venta).      | Bloquear confirmación.                                          |
| 4.3 | Usuario cancela en la confirmación. | No se registra nada.                                            |

**BOSQUEJO**
![Bosquejo 1](evidencia/Bosquejo1.png)

---

### Use Case 02

**Identificador:** UC-02  
**Nombre:** Consultar cartera (posiciones y P&L)

**Descripción:** El usuario autenticado puede consultar su cartera actual con posiciones, valores y rendimiento (P&L).

**Actores:**

- Usuario autenticado

**Precondiciones:**

- Existen posiciones o cero posiciones.
- Se asume sesión activa.

**Post condiciones:**

- Información mostrada; sin cambios en datos.

**Secuencia normal**

| #   | Acción (actor)          | Reacción (sistema)                                                                            |
| --- | ----------------------- | --------------------------------------------------------------------------------------------- |
| 1   | Usuario abre “Cartera”. | Sistema lista posiciones con cantidad, costo promedio, valor actual y P&L por activo y total. |
| 2   | Usuario ordena/filtra.  | Sistema actualiza la visualización.                                                           |

**Secuencia alternativa**

| #   | Acción (actor)  | Reacción (sistema)                                 |
| --- | --------------- | -------------------------------------------------- |
| 1.1 | Sin posiciones. | Mostrar estado vacío con ayuda/atajos para operar. |

**BOSQUEJO**
![Bosquejo 2](evidencia/Bosquejo2.png)

---

### Use Case 03

**Identificador:** UC-03  
**Nombre:** Ver historial y exportar a CSV

**Descripción:** El usuario autenticado puede visualizar el historial de operaciones y exportarlo a un archivo CSV.

**Actores:**

- Usuario autenticado

**Precondiciones:**

- Existen registros de operaciones.
- Se asume sesión activa.

**Post condiciones:**

- Archivo CSV descargado.

**Secuencia normal**

| #   | Acción (actor)                        | Reacción (sistema)                       |
| --- | ------------------------------------- | ---------------------------------------- |
| 1   | Usuario abre “Historial”.             | Sistema muestra operaciones registradas. |
| 2   | Usuario filtra por fecha/activo/tipo. | Sistema muestra registros coincidentes.  |
| 3   | Usuario presiona Exportar.            | Sistema descarga archivo CSV.            |

**Secuencia alternativa**

| #   | Acción (actor) | Reacción (sistema)                        |
| --- | -------------- | ----------------------------------------- |
| 1.1 | Sin registros. | Mostrar estado vacío con enlace a operar. |

**BOSQUEJO**
![Bosquejo 3](evidencia/Bosquejo3.png)

---

### Use Case 04

**Identificador:** UC-04  
**Nombre:** Depositar/Retirar fondos

**Descripción:** El usuario autenticado puede realizar movimientos de fondos dentro de su cuenta seleccionada.

**Actores:**

- Usuario autenticado

**Precondiciones:**

- Cuenta seleccionada (p. ej., Simulado).
- Se asume sesión activa.

**Post condiciones:**

- Movimiento registrado; saldo actualizado.

**Secuencia normal**

| #   | Acción (actor)                                        | Reacción (sistema)                                           |
| --- | ----------------------------------------------------- | ------------------------------------------------------------ |
| 1   | Usuario abre “Fondos”.                                | Sistema muestra opciones de movimiento.                      |
| 2   | Usuario selecciona Depósito o Retiro e ingresa monto. | Sistema valida formato y reglas (monto > 0).                 |
| 3   | —                                                     | Sistema registra la transacción y actualiza saldoDisponible. |
| 4   | —                                                     | Sistema muestra confirmación y agrega registro al Historial. |

**Secuencia alternativa**

| #   | Acción (actor)                 | Reacción (sistema)                          |
| --- | ------------------------------ | ------------------------------------------- |
| 2.1 | Monto inválido.                | Mostrar mensaje claro y bloquear envío.     |
| 2.2 | Retiro con saldo insuficiente. | Bloquear y sugerir monto máximo disponible. |
| 2.3 | Cancelación del usuario.       | Sin cambios.                                |

**BOSQUEJO**
![Bosquejo 4](evidencia/Bosquejo4.png)

---

### Use Case 05

**Identificador:** UC-05  
**Nombre:** Ver detalle de un activo

**Descripción:** El usuario autenticado puede consultar la información detallada de un activo específico.

**Actores:**

- Usuario autenticado

**Precondiciones:**

- Existe el activo en el listado.
- Se asume sesión activa.

**Post condiciones:**

- Información mostrada; sin cambios de datos.

**Secuencia normal**

| #   | Acción (actor)                            | Reacción (sistema)                                                                          |
| --- | ----------------------------------------- | ------------------------------------------------------------------------------------------- |
| 1   | Usuario selecciona un activo del Listado. | Sistema muestra detalle: precio simulado/referencial, variación simple y breve descripción. |
| 2   | Usuario decide operar desde aquí.         | Sistema permite iniciar UC-01.                                                              |

**Secuencia alternativa**

| #   | Acción (actor)          | Reacción (sistema)                               |
| --- | ----------------------- | ------------------------------------------------ |
| 1.1 | Error al cargar precio. | Mostrar valor más reciente disponible y aviso.   |
| 1.2 | Activo inhabilitado.    | Deshabilitar botones de operar y mostrar motivo. |

**BOSQUEJO**
![Bosquejo 5](evidencia/Bosquejo5.png)

---

### Use Case 06

**Identificador:** UC-06  
**Nombre:** Crear cuenta en modo simulado con saldo inicial

**Descripción:** El usuario autenticado puede crear una cuenta en modo simulado y configurar un saldo inicial.

**Actores:**

- Usuario autenticado

**Precondiciones:**

- Se asume sesión activa.

**Post condiciones:**

- Cuenta en Simulado creada con saldo virtual.

**Secuencia normal**

| #   | Acción (actor)                                            | Reacción (sistema)                                 |
| --- | --------------------------------------------------------- | -------------------------------------------------- |
| 1   | Usuario abre “Cuentas” → “Crear cuenta”.                  | Sistema muestra opciones.                          |
| 2   | Usuario selecciona Modo: Simulado y ajusta saldo inicial. | Sistema crea la cuenta y la establece como activa. |
| 3   | —                                                         | UI muestra etiqueta de modo (Simulado).            |

**Secuencia alternativa**

| #   | Acción (actor)                          | Reacción (sistema)                      |
| --- | --------------------------------------- | --------------------------------------- |
| 2.1 | Saldo inicial fuera de rango permitido. | Mostrar mensaje y solicitar corrección. |
| 2.2 | Error de creación.                      | Reintentar o volver con mensaje claro.  |

**BOSQUEJO**
![Bosquejo 6](evidencia/Bosquejo6.png)

---

### Use Case 07

**Identificador:** UC-07  
**Nombre:** Ver ayudas y glosario en contexto

**Descripción:** El usuario autenticado puede acceder a explicaciones breves sobre términos financieros sin perder el estado de la pantalla.

**Actores:**

- Usuario autenticado

**Precondiciones:**

- Pantalla con términos marcados (p. ej., P&L, costo promedio).
- Se asume sesión activa.

**Post condiciones:**

- El usuario recibe ayuda sin perder el estado.

**Secuencia normal**

| #   | Acción (actor)                                           | Reacción (sistema)                           |
| --- | -------------------------------------------------------- | -------------------------------------------- |
| 1   | Usuario toca el ícono de ayuda/tooltip sobre un término. | Sistema muestra explicación breve y ejemplo. |
| 2   | Usuario cierra el tooltip.                               | El formulario/pantalla mantiene su estado.   |

**Secuencia alternativa**

| #   | Acción (actor)                       | Reacción (sistema)         |
| --- | ------------------------------------ | -------------------------- |
| 1.1 | Ayuda no disponible para el término. | Enlace a glosario general. |

**BOSQUEJO**
![Bosquejo 7](evidencia/Bosquejo7.png)

---

## Modelo de Dominio

- Presentar un _Modelo Entidad-Relación (MER)_ o _diagrama UML de clases_.
- Definir los conceptos principales y sus relaciones.
- Explicar brevemente cada entidad/concepto.

### MER

[MER](evidencia/WhatsApp%20Image%202025-10-05%20at%209.07.40%20PM.jpeg)

- USUARIO
  Persona registrada que utiliza la aplicación. Administra una o más cuentas.
  Atributos clave: idUsuario, nombre, email (único), contraseña (hash), rol.
  Responsabilidad: autenticarse y operar a través de sus cuentas.

- CUENTA
  Billetera operativa asociada a un usuario; concentra saldo y tenencias.
  Atributos clave: idCuenta, saldoDisponible (y, si aplica: moneda, modo {SIM,REAL}).
  Responsabilidad: origen/destino de operaciones y de movimientos de dinero.

- OPERACIÓN
  Intención de mercado iniciada desde una cuenta (p. ej., compra o venta).
  Atributos clave: idOperacion, tipoOperacion {COMPRA,VENTA}, cantidad/monto, (opcional: precioLimite, estado, ts).
  Responsabilidad: representar la orden que, al confirmarse, impacta posiciones y saldo.

- TRANSACCIÓN
  Movimiento de fondos de una cuenta (depósito, retiro o ajuste).
  Atributos clave: idTransaccion, tipo {DEPOSITO,RETIRO,AJUSTE}, monto, moneda, ts.
  Responsabilidad: reflejar entradas/salidas de dinero (no compra/venta de instrumentos).

- POSICIÓN
  Tenencia de un instrumento dentro de una cuenta: cantidad y costo promedio.
  Atributos clave: idPosicion, cantidad, costoPromedio, fechaActualizacion.
  Responsabilidad: permitir ver la cartera y calcular P&L básico.

---

## Verificación y Validación

- _Verificación:_ describir cómo comprobaron que los RF/RNF cumplen con lo especificado (revisiones, checklist, trazabilidad).
- _Validación:_ actividades con usuarios (feedback de encuestas, entrevistas, prototipos).
- Mostrar resultados obtenidos y cómo influyeron en futuras mejoras al proyecto.

- Verificación (¿cumple con lo especificado?)

Método: revisiones por pares, checklist de RF/RNF, criterios de aceptación por US, trazabilidad requisito,prueba,evidencia.

### ✅ Checklist RF

| Ítem                                    | Criterio                                               | Estado |
| --------------------------------------- | ------------------------------------------------------ | ------ |
| **RF-01** Registro/Login                | 2–3 pasos, validaciones y bloqueo tras 5 intentos      | ✅     |
| **RF-04** Compra/Venta con confirmación | Resumen (activo, cantidad, precio, total, impacto)     | ✅     |
| **RF-05** Cartera con P&L               | Cantidad, costo promedio, P&L por activo y total       | ✅     |
| **RF-07** Historial                     | Fecha, tipo, activo, cantidad, precio, total + filtros | ✅     |
| **RF-08** Exportar CSV                  | Columnas requeridas                                    | ✅     |
| **RF-10** Costos hipotéticos            | Desglose informativo en confirmación                   | ✅     |

---

### ✅ Checklist RNF

| Ítem            | Criterio medible                                          | Estado |
| --------------- | --------------------------------------------------------- | ------ |
| **RNF-PERF-01** | Confirmar ≤ **2 s**                                       | ✅     |
| **RNF-PERF-02** | Listado ≤ **1.5 s**                                       | ✅     |
| **RNF-SEC-01**  | Hash + bloqueo de cuenta tras 5 intentos                  | ✅     |
| **RNF-UX-01**   | Lenguaje claro + tooltips (P&L, costo promedio, comisión) | ✅     |
| **RNF-COMP-01** | Responsive + compatibilidad con navegadores principales   | ✅     |
| **RNF-LOG-01**  | Auditoría con timestamp y usuario por ejecución           | ✅     |

---

### 🔗 Trazabilidad (extracto)

| Requisito       | Caso / Prueba asociada       |
| --------------- | ---------------------------- |
| **RF-04**       | UC-02 (Colocar orden)        |
| **RF-08**       | UC-04 (Historial / Exportar) |
| **RNF-PERF-01** | Pruebas de tiempo            |
| **RNF-SEC-01**  | Caso negativo de login       |

---

### ✅ Validación (¿sirve para el usuario?)

**Método:** encuesta (9 preguntas), entrevistas y test con prototipo de baja fidelidad (US críticas).

**Actividades:**

- Encuesta prioriza modo _Simulado_, _Confirmación_, _Cartera/Historial_ y _CSV_.
- Entrevistas: miedo a “tocar mal”, necesidad de costos hipotéticos y lenguaje sin jerga.

**Hallazgos clave:**

- Confirmación de orden: varios usuarios la pidieron explícita.
- Cartera con P&L: prioridad alta para la mayoría.
- Historial/CSV: útil para análisis.
- Satisfacción general (1–5): **4.2 promedio**.

---

### ✅ Resultados e impacto (mejoras aplicadas)

**Cambios realizados tras feedback y pruebas:**

- **Confirmación más clara:** mayor jerarquía del total e impacto en saldo.
- **Tooltips añadidos:** P&L, costo promedio y comisión.
- **Historial mejorado:** filtro por activo y orden descendente por fecha.
- **CSV ampliado:** columnas _id de operación_ y _modo SIM/REAL_.

---

## Descripción del Trabajo Individual

- Detallar el trabajo de cada integrante:
  - Fechas
  - Actividades realizadas
  - Participantes
  - Cantidad de horas invertidas

- Incluir un cuadro o tabla con el resumen por persona (horas totales, tareas clave).

Descripción del Trabajo Individual

Integrantes: Cristian Seoane — Nicolás Seoane
Carrera: Licenciatura en Sistemas
Asignatura: Fundamentos de Ingeniería de Software

Trabajo de Cristian Seoane
2025-10-01 — Inicialización del repositorio y estructura base

Participantes: Cristian (principal)
Horas: 2 h
Creación del repo local, git init, .gitignore, estructura docs/, modelos/, evidencia/, README.md.

2025-10-02 — Estrategia de ramas y Conventional Commits

Participantes: Cristian
Horas: 1 h
Definición de main, dev, feature/\*, plantilla de PR y ejemplos de mensajes.

2025-10-03 — Guion de entrevistas + 2 entrevistas (remotas)

Participantes: Cristian
Horas: 2 h
Guion semiestructurado, ejecución y notas (perfil principiante e intermedio).

2025-10-04 — Google Form (encuesta 9 preguntas) y difusión

Participantes: Cristian
Horas: 2 h
Carga del formulario, revisión de opciones, envío a contactos.

2025-10-05 — Análisis de respuestas (encuesta) y síntesis de hallazgos

Participantes: Cristian
Horas: 2.5 h
Conteos, priorización (modo simulado, confirmación, cartera/historial, CSV).

2025-10-06 — Redacción “Investigación” (borrador)

Participantes: Cristian
Horas: 2 h
Métodos, hallazgos, trazabilidad a requisitos.

2025-10-08 — MER (borrador) + entidades base en draw.io

Participantes: Cristian
Horas: 2 h
Usuario, Cuenta, Operación, Transacción, Posición.

2025-10-10 — US/UC + criterios de aceptación

Participantes: Cristian
Horas: 2 h

2025-10-12 — Anexo A (capturas de Google Form) en informe_1.md

Participantes: Cristian
Horas: 1 h
Organización de evidencia/, inserción de imágenes y pies de figura.

Trabajo de Nicolás Seoane
2025-10-01 — Clonado del repo y README (instalación/estructura)

Participantes: Nicolás (principal)
Horas: 2 h
git clone, ajustes de README (cómo ver informe_1.md, estructura).

2025-10-03 — 3 entrevistas (1 intermedio, 2 avanzados)

Participantes: Nicolás
Horas: 2 h
Ejecución, transcripción breve y extracción de citas clave.

2025-10-06 — RF/RNF (redacción y afinado)

Participantes: Nicolás
Horas: 2 h
Especificación de RF-04..RF-12 y RNF-06..RNF-12 con métricas (≤2 s, ≤1.5 s).

2025-10-07 — MER (ajustes) y glosario de dominio

Participantes: Nicolás
Horas: 2 h
Aclaración de Operación vs Transacción; notas de integridad y cardinalidades.

2025-10-09 — US/UC

Participantes: Nicolás
Horas: 3 h
Cartera, Historial/CSV con flujos y condiciones de éxito.

2025-10-11 — Verificación y Validación

Participantes: Nicolás
Horas: 2 h
Checklists RF/RNF, trazabilidad y resultados de validación.

2025-10-13 — Anexos

Participantes: Nicolás
Horas: 2 h
Capturas de confirmación/cartera/historial, tabla de tiempos, CSV demo.

| Integrante        | Horas totales | Tareas clave                                                                        |
| ----------------- | ------------- | ----------------------------------------------------------------------------------- |
| _Cristian Seoane_ | _16.0 h_      | Repo/estructura, entrevistas (2), encuesta+análisis, MER (borrador), US/UC, Anexo A |
| _Nicolás Seoane_  | _15.0 h_      | Entrevistas (3), RF/RNF, MER (ajustes), US/UC, Verif&Valid, Anexos                  |

---

## Reflexión

- Reflexionar como equipo sobre:
  - Dinámica de trabajo y comunicación.
  - Dificultades y desafíos encontrados.
  - Qué funcionó bien y qué no.
  - Lecciones aprendidas hasta ahora.

- Mantener un tono crítico y constructivo, no sólo descriptivo.

- Reflexión
  Dinámica de trabajo y comunicación

Como equipo adoptamos Git Flow (main/dev/feature) y PRs con mínimo un revisor. Esto ordenó los aportes y nos dio un canal claro para discutir cambios. En la práctica, funcionó mejor la comunicación. El README + estructura /docs y /modelos ayudó a que todos supieran “dónde va cada cosa”.

Dificultades y desafíos

Alcance y foco: al inicio mezclamos ideas de “simulado” y “real” sin separar criterios.

Lenguaje y dominio:Precio promedio y costos tributarios generaron confusiones.

Evidencia→requisito: costó trazar cada RF/RNF a una fuente.

Modelo: la primera versión del MER fue corta (faltaban ORDEN, EJECUCION, POSICION); lo resolvimos iterando con draw.io.

Tiempo: la encuesta llevó más de lo previsto.

Qué funcionó bien

PRs pequeños y frecuentes: aceleraron revisiones y evitaron conflictos grandes.

Entrevistas + encuesta (9 preguntas): dieron prioridades claras (modo simulado, confirmación, cartera/historial, transparencia de costos).

Decisiones visibles: checklist de RF/RNF con criterios medibles (tiempos de respuesta, compatibilidad).

Diagrama MER iterativo: permitió alinear conceptos de dominio antes de pensar en UI o base de datos.

Qué no funcionó tan bien

RF genéricos en el primer borrador (no reflejaban trading); hubo que reescribirlos con verbos y campos del dominio.

Reuniones extensas sin agenda cerrada; mejoró al pasar a notas breves y acuerdos en PR.

Evidencias dispersas (capturas sueltas); lo corregimos centralizando en assets/evidencias_repo/.

Lecciones aprendidas

Primero el problema y el vocabulario, después la solución: glosario y ejemplos evitan malentendidos.

Menos es más en el MVP: simulado con confirmación, cartera/historial y costos hipotéticos ya entrega valor y es defendible.

Medir ayuda a decidir: RNF con tiempos objetivo y compatibilidad concreta orientan el diseño y las pruebas.

Trazabilidad obliga a pensar: vincular hallazgos con requisitos evita “caprichos” y facilita defender decisiones ante el docente.

Próximos pasos (constructivos)

Criterios de aceptación por RF clave (compra/venta, confirmación, cartera, historial).

Prototipo navegable de los 3–4 flujos críticos y mini-tests con 3–5 usuarios (validación rápida).

Matriz de riesgos (p. ej., inconsistencias de posiciones, mensajes de error poco claros) y mitigaciones.

Evidencias ordenadas: PRs etiquetados, capturas y resultados de encuesta/entrevistas en /assets con referencias en el informe.

## En síntesis, avanzamos con una base ordenada y defendible: investigación triangulada, requisitos trazables y un modelo de dominio consistente. El foco ahora es cerrar el MVP con pruebas rápidas y criterios de aceptación que faciliten la corrección y demuestren calidad.
