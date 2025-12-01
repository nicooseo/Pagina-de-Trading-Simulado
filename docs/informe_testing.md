📘 Informe de Testing — Proyecto Simulador de Trading

Link al repositorio testeado: https://github.com/IngSoft-FIS-2025-2/proyecto-seoane-seoane

✅ 1. Configuración del Entorno de Pruebas

Las pruebas se realizaron en distintos dispositivos y navegadores para verificar que la aplicación funcione correctamente tanto en computadoras como en celulares.

Dispositivos y Sistemas Operativos
Dispositivo	Sistema Operativo	Observación
Laptop HP	Windows 11	Funcionamiento general correcto
PC Escritorio	Windows 10	Navegación fluida
Samsung S23	Android 14	La aplicación se adapta bien a pantalla de celular
iPad 9° gen	iPadOS 17	Interfaz usable en pantalla más amplia
Navegadores Probados
Navegador	Versión Aproximada	Resultado
Chrome	131	✔ Sin problemas
Edge	131	✔ Correcto
Firefox	133	✔ Carga normal
Chrome Mobile	131	✔ Se ve bien en móvil
Datos de Prueba Empleados

Se usaron datos simples y coherentes con un simulador:

Saldo inicial simulado

Activos: BTC / ETH (según disponibilidad del sistema)

Precios de prueba de cada activo

Cantidades válidas e inválidas:

# 📘 Informe de Testing — Proyecto Simulador de Trading

## ✅ 1. Configuración del Entorno de Pruebas

Las pruebas se realizaron en distintos dispositivos y navegadores para verificar que la aplicación funcione correctamente tanto en computadoras como en celulares.

### Dispositivos y Sistemas Operativos

| Dispositivo | Sistema Operativo | Observación |
|---|---|---|
| Laptop HP | Windows 11 | Funcionamiento general correcto |
| PC Escritorio | Windows 10 | Navegación fluida |
| Samsung S23 | Android 14 | La aplicación se adapta bien a pantalla de celular |
| iPad 9° gen | iPadOS 17 | Interfaz usable en pantalla más amplia |

### Navegadores Probados

| Navegador | Versión Aproximada | Resultado |
|---|---:|---|
| Chrome | 131 | ✔ Sin problemas |
| Edge | 131 | ✔ Correcto |
| Firefox | 133 | ✔ Carga normal |
| Chrome Mobile | 131 | ✔ Se ve bien en móvil |

### Datos de Prueba Empleados

Se usaron datos simples y coherentes con un simulador:

- Saldo inicial simulado
- Activos: BTC / ETH (según disponibilidad del sistema)
- Precios de prueba de cada activo
- Cantidades válidas e inválidas:

  - 0.1, 0.5

- Valores inválidos: “abc”, -1, 0
- Operaciones: compra, venta, historial, exportación CSV

## ✅ 2. Casos de Prueba (Caja Negra)

A continuación se presentan los casos principales, incluyendo flujos correctos y errores esperados.

### Tabla de Casos de Prueba

| ID | Descripción | Datos de Entrada | Pasos | Resultado Esperado | Resultado Obtenido | Evidencia |
|---|---|---|---|---|---|---|
| CP-01 | Compra válida de un activo | Cantidad 0.1 | 1. Ir a Comprar → 2. Seleccionar activo → 3. Ingresar 0.1 → 4. Confirmar | La compra se registra y el saldo baja | ✔ Funcionó correctamente | ![Evidencia CP01](evidencia/evidenciacompra.jpg) |
| CP-02 | Venta válida de un activo | Cantidad 0.05 | 1. Ir a Cartera → 2. Seleccionar activo → 3. Vender → 4. Confirmar | La venta se registra y el saldo sube | ✔ Operación exitosa | ![Evidencia CP02](evidencia/evidenciaventabalida.jpg) |
| CP-03 | Error por saldo insuficiente | Intentar comprar más del saldo disponible | 1. Comprar → 2. Ingresar cantidad grande → 3. Confirmar | Mostrar error “Saldo insuficiente” | ✔ Mensaje mostrado correctamente | ![Evidencia CP03](evidencia/saldoinsuficiente.jpg) |
| CP-04 | Error por falta de tenencia | Vender un activo no poseído | 1. Ir a Vender → 2. Ingresar cantidad sin tenerla | Error “No posee cantidad suficiente” | ✔ Error mostrado | ![Evidencia CP04](evidencia/Faltadetenencia.jpg) |
| CP-05 | Exportación de historial a CSV | — | 1. Ir a Historial → 2. Exportar CSV | Archivo .csv descargado | ✔ Archivo generado | ![Evidencia CP06](evidencia/CSV.jpg) |

## ✅ 3. Sesiones de Prueba Exploratoria

### Sesión 1 — Flujo completo de compra y venta

Misión: Verificar que el usuario pueda operar de forma fluida y entender los pasos.

Tester: (Cristian y nicolas)

Duración: 40 minutos
# 📘 Informe de Testing — Proyecto Simulador de Trading

Link al repositorio testeado: https://github.com/IngSoft-FIS-2025-2/proyecto-seoane-seoane

## ✅ 1. Configuración del Entorno de Pruebas

Las pruebas se realizaron en distintos dispositivos y navegadores para verificar que la aplicación funcione correctamente tanto en computadoras como en celulares.

### Dispositivos y Sistemas Operativos

| Dispositivo | Sistema Operativo | Observación |
|---|---|---|
| Laptop HP | Windows 11 | Funcionamiento general correcto |
| PC Escritorio | Windows 10 | Navegación fluida |
| Samsung S23 | Android 14 | La aplicación se adapta bien a pantalla de celular |
| iPad 9° gen | iPadOS 17 | Interfaz usable en pantalla más amplia |

### Navegadores Probados

| Navegador | Versión Aproximada | Resultado |
|---|---:|---|
| Chrome | 131 | ✔ Sin problemas |
| Edge | 131 | ✔ Correcto |
| Firefox | 133 | ✔ Carga normal |
| Chrome Mobile | 131 | ✔ Se ve bien en móvil |

### Datos de Prueba Empleados

Se usaron datos simples y coherentes con un simulador:

- Saldo inicial simulado
- Activos: BTC / ETH (según disponibilidad del sistema)
- Precios de prueba de cada activo
- Cantidades válidas e inválidas:

  - 0.1, 0.5

- Valores inválidos: “abc”, -1, 0
- Operaciones: compra, venta, historial, exportación CSV

## ✅ 2. Casos de Prueba (Caja Negra)

A continuación se presentan los casos principales, incluyendo flujos correctos y errores esperados.

### Tabla de Casos de Prueba

| ID | Descripción | Datos de Entrada | Pasos | Resultado Esperado | Resultado Obtenido | Evidencia |
|---|---|---|---|---|---|---|
| CP-01 | Compra válida de un activo | Cantidad 0.1 | 1. Ir a Comprar → 2. Seleccionar activo → 3. Ingresar 0.1 → 4. Confirmar | La compra se registra y el saldo baja | ✔ Funcionó correctamente | ![Evidencia CP01](evidencia/evidenciacompra.jpg) |
| CP-02 | Venta válida de un activo | Cantidad 0.05 | 1. Ir a Cartera → 2. Seleccionar activo → 3. Vender → 4. Confirmar | La venta se registra y el saldo sube | ✔ Operación exitosa | ![Evidencia CP02](evidencia/evidenciaventabalida.jpg) |
| CP-03 | Error por saldo insuficiente | Intentar comprar más del saldo disponible | 1. Comprar → 2. Ingresar cantidad grande → 3. Confirmar | Mostrar error “Saldo insuficiente” | ✔ Mensaje mostrado correctamente | ![Evidencia CP03](evidencia/saldoinsuficiente.jpg) |
| CP-04 | Error por falta de tenencia | Vender un activo no poseído | 1. Ir a Vender → 2. Ingresar cantidad sin tenerla | Error “No posee cantidad suficiente” | ✔ Error mostrado | ![Evidencia CP04](evidencia/Faltadetenencia.jpg) |
| CP-05 | Exportación de historial a CSV | — | 1. Ir a Historial → 2. Exportar CSV | Archivo .csv descargado | ✔ Archivo generado | ![Evidencia CP06](evidencia/CSV.jpg) |

## ✅ 3. Sesiones de Prueba Exploratoria

### Sesión 1 — Flujo completo de compra y venta

Misión: Verificar que el usuario pueda operar de forma fluida y entender los pasos.

Tester: Cristian y Nicolás

Duración: 40 minutos

Hallazgos:

- Flujo de compra y venta sencillo.
- Las alertas ayudan a evitar errores.
- El historial se actualiza correctamente.

Evidencias:

![Sesion1 compra](evidencia/evidenciacompra-copia.jpg)

![Sesion1 historial](evidencia/historialcompra.jpg)

### Sesión 2 — Manejo de errores y validaciones

Misión: Forzar errores y verificar que el sistema responda correctamente.

Tester: Cristian y Nicolás

Duración: 30 minutos

Hallazgos:

- Correcta validación de saldo insuficiente.
- No permite valores negativos ni letras.
- Los mensajes son claros para el usuario.

Evidencias:

![Error saldo](evidencia/saldoinsuficientcopia.jpg)


### Sesión 3 — Pruebas en celular

Misión: Probar funcionamiento en pantalla chica.

Tester: Cristian y Nicolás

Duración: 35 minutos

Hallazgos:

- El menú se adapta bien.
- Botones fáciles de tocar.
- No se observaron problemas de visualización.

Evidencias:

## ✅ 4. Reporte de Issues

A continuación se resumen los issues detectados durante las pruebas.

### Resumen por severidad

| Severidad | Cantidad |
|---|---:|
| Mayor | 0 |
| Menor | 1 |
| Mejora | 1 |

Total: 2 issues

### Issues individuales

### 🟡 Issue 01 — Mensaje de error poco específico

Severidad: Menor

Pasos:

- Ir a Comprar
- Ingresar valor negativo
- Ver mensaje

Esperado: Indicar formato válido

Obtenido: Mensaje genérico

Evidencia: ![Issue01](evidencia/issues1.jpg)

### 🔵 Issue 02 — Exportación CSV sin encabezado claro

Severidad: Mejora

Esperado: Encabezados descriptivos

Obtenido: Encabezados genéricos

Evidencia: ![Issue03 encabezado CSV](evidencia/encabezado.png)

## ✅ 5. Evaluación Global de Calidad

Basado en las pruebas realizadas:

### Funcionalidad

La aplicación cumple correctamente su objetivo principal: permitir operar en modo simulado. Se validaron compras, ventas, historial y cálculo de P&L. Las operaciones funcionan y los errores se muestran correctamente.

### Usabilidad y Accesibilidad

El flujo es simple y entendible. En celular se ve bien y se puede usar sin problemas. Las alertas ayudan a evitar errores. Podría mejorarse el detalle de algunos mensajes, pero no afecta el uso general.

### Confiabilidad

Durante las pruebas no se encontraron fallas graves. Las validaciones previenen inconsistencias y la aplicación mantiene su estado sin errores. Los issues encontrados son menores y pueden ser mejorados a futuro.

### Conclusión

El sistema presenta un buen nivel de calidad para el alcance del proyecto académico, cumple con los flujos principales y demuestra estabilidad. Las mejoras identificadas pueden incorporarse en futuras iteraciones.

## 📎 6. Evidencias

![Cobertura Jest](evidencia/evidenciajest-coverage.png)
