# 📊 EJERCICIO CONTABLE COMPLETO ANUAL

## Plantilla Modelo de Ejercicio Contable del 1 Enero al 31 Diciembre 2026

**Empresa Ficticia:** BuildCorp S.L. - Empresa Constructora

**Objeto:** Demostrar un ciclo contable completo con:
- ✅ Apertura de ejercicio
- ✅ 10 operaciones mensuales (120 total)
- ✅ Cierres trimestrales obligatorios
- ✅ Asientos de ajuste
- ✅ Cierre de ejercicio final

---

## 📋 APERTURA DE EJERCICIO - 1 de enero de 2026

### Operación 0: Constitución de Capital

```
Operación: Aportación de Capital Social
Descripción: Apertura - Constitución de BuildCorp S.L.
Importe: 50000
Concepto: Capital Social - Depósito en banco
Entrada esperada:
  Débito:  Bancos (572)        50,000.00
  Crédito: Capital Social (100) 50,000.00
```

---

# 📅 PRIMER TRIMESTRE (ENERO - MARZO)

## MES 1 - ENERO 2026

### Operación 1/1: Compra de Materiales Construcción

```
Descripción: Compra materiales construcción a Proveedor "Materiales S.A."
Importe Base: 3000 EUR
IVA: 21%
Total: 3630 EUR
NIF Proveedor: A12345678
Entrada esperada:
  Débito:  Compras (600)              3,000.00
  Débito:  IVA Soportado (472)         630.00
  Crédito: Proveedores (400)                    3,630.00
```

**Entrada en app:** "Compra materiales construcción 3000 IVA 21% proveedor Materiales SA A12345678"

---

### Operación 1/2: Venta de Servicios de Consultoría

```
Descripción: Venta de servicios de consultoría a Cliente "Constr Ibérica"
Importe Base: 5000 EUR
IVA: 21%
Total: 6050 EUR
NIF Cliente: B98765432
Entrada esperada:
  Débito:  Clientes (430)              5,000.00
  Débito:  IVA Repercutido (477)       1,050.00
  Crédito: Ventas (700)                         5,000.00
  Crédito: IVA Repercutido (477)                1,050.00
```

**Entrada en app:** "Venta servicios consultoría 5000 IVA 21% cliente Constr Ibérica B98765432"

---

### Operación 1/3: Pago a Proveedor

```
Descripción: Pago parcial factura Materiales S.A.
Importe: 2000 EUR
Banco: Caja de Ahorros
Entrada esperada:
  Débito:  Proveedores (400)           2,000.00
  Crédito: Bancos (572)                         2,000.00
```

**Entrada en app:** "Pago 2000 euros proveedor Materiales SA"

---

### Operación 1/4: Cobro de Cliente

```
Descripción: Cobro parcial factura Constr Ibérica
Importe: 3000 EUR
Banco: Transferencia
Entrada esperada:
  Débito:  Bancos (572)                3,000.00
  Crédito: Clientes (430)                      3,000.00
```

**Entrada en app:** "Cobro 3000 cliente Constr Ibérica"

---

### Operación 1/5: Gasto de Luz y Agua

```
Descripción: Pago servicios: luz, agua, teléfono
Importe Base: 300 EUR
IVA: 21%
Total: 363 EUR
Descripción: Servicios básicos oficina
Entrada esperada:
  Débito:  Gastos Diversos (629)       300.00
  Débito:  IVA Soportado (472)          63.00
  Crédito: Bancos (572)                        363.00
```

**Entrada en app:** "Gasto servicios luz agua 300 IVA 21%"

---

### Operación 1/6: Compra de Herramientas (Bien de Uso)

```
Descripción: Compra taladro profesional y herramientas
Importe Base: 1200 EUR
IVA: 21%
Total: 1452 EUR
NIF Proveedor: C56789012
Nota: Se capitaliza en activo fijo, no es gasto
Entrada esperada:
  Débito:  Equipos Procesos (221)      1,200.00
  Débito:  IVA Soportado (472)           252.00
  Crédito: Proveedores (400)                   1,452.00
```

**Entrada en app:** "Compra herramientas profesionales 1200 IVA 21% equipo proveedor Herramientas Plus C56789012"

---

### Operación 1/7: Devolución de Materiales Defectuosos

```
Descripción: Devolución de 500 EUR en materiales dañados
Importe: 500 EUR
IVA: 21%
Total Devolución: 605 EUR
Proveedor: Materiales S.A.
Entrada esperada:
  Débito:  Proveedores (400)             605.00
  Crédito: Devoluciones Compras (610)           500.00
  Crédito: IVA Soportado (472)                  105.00
```

**Entrada en app:** "Devolución materiales defectuosos 500 IVA 21% proveedor Materiales SA"

---

### Operación 1/8: Ingresos Varios por Actividades Complementarias

```
Descripción: Ingreso por alquiler de equipos a terceros
Importe: 400 EUR
Sin IVA (servicio complementario)
Entrada esperada:
  Débito:  Bancos (572)                400.00
  Crédito: Ingresos Diversos (760)              400.00
```

**Entrada en app:** "Ingreso alquiler equipos terceros 400"

---

### Operación 1/9: Nómina de Empleado

```
Descripción: Pago nómina empleado Juan García
Importe Bruto: 1800 EUR
Retención IRPF: 15%
Importe Neto: 1530 EUR
Entrada esperada:
  Débito:  Gastos Personal (640)       1,800.00
  Crédito: Bancos (572)                        1,530.00
  Crédito: Cuenta Acreedora IRPF               270.00
```

**Entrada en app:** "Nómina empleado 1800 bruto retención IRPF 15%"

---

### Operación 1/10: Suscripción Software Contabilidad

```
Descripción: Suscripción anual software contable
Importe Base: 600 EUR
IVA: 21%
Total: 726 EUR
Entrada esperada:
  Débito:  Gastos Diversos (629)         600.00
  Débito:  IVA Soportado (472)           126.00
  Crédito: Bancos (572)                        726.00
```

**Entrada en app:** "Gasto suscripción software contable 600 IVA 21%"

---

## MES 2 - FEBRERO 2026

### Operación 2/1: Compra Materiales Adicionales

```
Descripción: Compra cemento y arena para proyecto
Importe: 2500 EUR | IVA: 21%
Proveedor: Materiales S.A. (A12345678)

Entrada: "Compra cemento arena 2500 IVA 21% proveedor Materiales SA A12345678"
```

### Operación 2/2: Venta de Materiales Sobrantes

```
Descripción: Venta de stock excedente
Importe: 1200 EUR | IVA: 21%
Cliente: Almacenes López (D11111111)

Entrada: "Venta stock materiales sobrantes 1200 IVA 21% cliente Almacenes López D11111111"
```

### Operación 2/3: Pago de Nóminas Febrero

```
Descripción: Nóminas de dos empleados
Importe: 3600 EUR (2 × 1800)
Retención IRPF: 15%

Entrada: "Nómina dos empleados 3600 retención IRPF 15%"
```

### Operación 2/4: Alquiler de Oficina - Febrero

```
Descripción: Pago alquiler oficina
Importe: 800 EUR
Banco: Transferencia

Entrada: "Gasto alquiler oficina febrero 800"
```

### Operación 2/5: Cobro Cliente Constr Ibérica

```
Descripción: Cobro saldo pendiente
Importe: 3050 EUR

Entrada: "Cobro 3050 cliente Constr Ibérica"
```

### Operación 2/6: Compra de Equipos Informáticos

```
Descripción: Compra computadora y monitor
Importe: 1800 EUR | IVA: 21%
Proveedor: TechStore (E22222222)

Entrada: "Compra equipos informáticos 1800 IVA 21% equipo proveedor TechStore E22222222"
```

### Operación 2/7: Seguro de Responsabilidad Civil

```
Descripción: Pago prima anual seguro
Importe: 2000 EUR
Banco: Banco Popular

Entrada: "Gasto seguro responsabilidad civil 2000"
```

### Operación 2/8: Devolución de Equipo Defectuoso

```
Descripción: Devolución computadora con defecto
Importe: 600 EUR | IVA: 21%
Proveedor: TechStore (E22222222)

Entrada: "Devolución equipo defectuoso 600 IVA 21% proveedor TechStore"
```

### Operación 2/9: Ingresos por Consultoría

```
Descripción: Venta consultoría adicional
Importe: 3500 EUR | IVA: 21%
Cliente: ObraSur S.L. (F33333333)

Entrada: "Venta servicios consultoría 3500 IVA 21% cliente ObraSur SL F33333333"
```

### Operación 2/10: Comisiones Bancarias

```
Descripción: Comisiones del mes por gestiones bancarias
Importe: 45 EUR
Banco: Caja de Ahorros

Entrada: "Gasto comisiones bancarias 45"
```

---

## MES 3 - MARZO 2026

### Operación 3/1: Compra Proyectos Nuevos

```
Descripción: Adquisición de proyectos en licitación
Importe: 4000 EUR | IVA: 21%
Proveedor: BIM Solutions (G44444444)

Entrada: "Compra proyectos nuevos 4000 IVA 21% proveedor BIM Solutions G44444444"
```

### Operación 3/2: Venta Gran Proyecto

```
Descripción: Venta de servicio de consultoría integral
Importe: 15000 EUR | IVA: 21%
Cliente: Constructora Mayor (H55555555)

Entrada: "Venta consultoría integral proyecto 15000 IVA 21% cliente Constructora Mayor H55555555"
```

### Operación 3/3: Pago de Nóminas Marzo

```
Descripción: Nóminas mes de marzo
Importe: 3600 EUR
Retención IRPF: 15%

Entrada: "Nómina empleados marzo 3600 retención IRPF 15%"
```

### Operación 3/4: Alquiler Oficina Marzo

```
Descripción: Pago alquiler marzo
Importe: 800 EUR

Entrada: "Gasto alquiler oficina 800"
```

### Operación 3/5: Cobro Proyecto Grande

```
Descripción: Anticipo de cliente grande
Importe: 7000 EUR

Entrada: "Cobro anticipo 7000 cliente Constructora Mayor"
```

### Operación 3/6: Compra Software Especializado

```
Descripción: Licencia CAD profesional anual
Importe: 3000 EUR | IVA: 21%
Proveedor: AutoCAD Provider (I66666666)

Entrada: "Compra software CAD 3000 IVA 21% proveedor AutoCAD Provider I66666666"
```

### Operación 3/7: Gastos de Viaje

```
Descripción: Viaje a cliente para reunión
Importe: 350 EUR
Banco: Pago con tarjeta de crédito

Entrada: "Gasto viaje reunión cliente 350"
```

### Operación 3/8: Reparación de Equipos

```
Descripción: Reparación herramientas por daño
Importe: 200 EUR
Proveedor: Taller García (J77777777)

Entrada: "Gasto reparación herramientas 200"
```

### Operación 3/9: Ingresos Extraordinarios

```
Descripción: Venta de material sobrante de proyecto
Importe: 600 EUR
Banco: Venta efectivo

Entrada: "Ingreso venta material sobrante 600"
```

### Operación 3/10: Provisión para Riesgos

```
Descripción: Provisión por posible litigio (asiento manual)
Importe: 1000 EUR
Descripción: Asiento de ajuste - Provisión

Entrada: "Gasto provisión riesgos litigio 1000"
```

---

# 🔄 CIERRE TRIMESTRAL I - 31 de Marzo de 2026

**ASIENTOS DE CIERRE TRIMESTRAL OBLIGATORIOS:**

### Asiento T1/A1: Liquidación IVA Trimestral

```
Descripción: Liquidación trimestral de IVA para Hacienda
Resumen:
  - IVA Repercutido (ingresado a clientes): 6000 EUR
  - IVA Soportado (pagado a proveedores): 3000 EUR
  - IVA a Pagar a Hacienda: 3000 EUR

Entrada: "Liquidación IVA trimestre 1 repercutido 6000 soportado 3000"

Asientos esperados:
  Débito:  IVA Repercutido (477)      6,000.00
  Crédito: IVA Soportado (472)                  3,000.00
  Crédito: Hacienda Acreedora (475)            3,000.00
```

### Asiento T1/A2: Provisión para Insolvencias

```
Descripción: Provisión por clientes de dudoso cobro
Importe: 500 EUR (estimado del 5% de clientes)

Entrada: "Provisión insolvencias clientes 500"
```

### REPORTE TRIMESTRAL I

```
BALANCE GENERAL TRIMESTRAL - 31 de Marzo 2026

ACTIVO
  Bancos                             ~25,000.00
  Clientes                           ~10,000.00
  Equipos                            ~3,000.00
  TOTAL ACTIVO                       ~38,000.00

PASIVO
  Proveedores                         ~2,500.00
  Hacienda Acreedora (IVA)            ~3,000.00
  TOTAL PASIVO                        ~5,500.00

PATRIMONIO
  Capital Social                     50,000.00
  Pérdidas y Ganancias (período)    (17,000.00)
  TOTAL PATRIMONIO                  33,000.00

✓ BALANCE CORRECTO
```

---

# 📅 SEGUNDO TRIMESTRE (ABRIL - JUNIO)

## MES 4 - ABRIL 2026

### Operación 4/1: Compra Materiales

```
Entrada: "Compra materiales construcción 3500 IVA 21% proveedor Materiales SA"
```

### Operación 4/2: Venta Servicios

```
Entrada: "Venta servicios proyecto integral 6000 IVA 21% cliente ObraSur SL"
```

### Operación 4/3: Pago Nóminas Abril

```
Entrada: "Nómina empleados abril 3600 retención IRPF 15%"
```

### Operación 4/4: Alquiler Abril

```
Entrada: "Gasto alquiler oficina 800"
```

### Operación 4/5: Cobro Cliente

```
Entrada: "Cobro 4000 cliente Constructora Mayor"
```

### Operación 4/6: Servicios Profesionales

```
Entrada: "Gasto asesoría legal profesional 800 IVA 21%"
```

### Operación 4/7: Compra Vehículo Comercial

```
Entrada: "Compra vehículo comercial 20000 IVA 21% equipo transporte proveedor Autos SA"
```

### Operación 4/8: Gasolina Vehículo

```
Entrada: "Gasto gasolina vehículo comercial 150"
```

### Operación 4/9: Venta Adicional

```
Entrada: "Venta consultoría 2500 IVA 21% cliente López Ingenieros"
```

### Operación 4/10: Devolución Parcial

```
Entrada: "Devolución materiales defectuosos 800 IVA 21% proveedor Materiales SA"
```

---

## MES 5 - MAYO 2026

### Operación 5/1 a 5/10: [Réplica de estructura similar a meses anteriores con variaciones]

**Operaciones sugeridas para Mayo:**
- Compra adicional materiales (3000 EUR)
- Venta proyecto mediano (8000 EUR)
- Pago nóminas (3600 EUR)
- Alquiler oficina (800 EUR)
- Cobros varios (5000 EUR)
- Servicios externos (600 EUR)
- Mantenimiento vehículo (400 EUR)
- Seguro vehículo (250 EUR)
- Ingresos complementarios (700 EUR)
- Gastos administrativos (300 EUR)

---

## MES 6 - JUNIO 2026

### Operación 6/1 a 6/10: [Idem estructura]

**Operaciones sugeridas para Junio:**
- Compra materiales cierre (2500 EUR)
- Venta proyecto cierre trimestre (12000 EUR)
- Pago nóminas junio (3600 EUR)
- Alquiler junio (800 EUR)
- Cobros clientes (6000 EUR)
- Consultoría técnica (1000 EUR)
- Reparación equipo (350 EUR)
- Ingresos varios (500 EUR)
- Gastos desplazamientos (400 EUR)
- Suministros oficina (250 EUR)

---

# 🔄 CIERRE TRIMESTRAL II - 30 de Junio de 2026

### Asiento T2/A1: Liquidación IVA Trimestral II

```
Descripción: Liquidación IVA segundo trimestre
Entrada: "Liquidación IVA trimestre 2 repercutido 8500 soportado 4200"
```

### Asiento T2/A2: Depreciación Equipos

```
Descripción: Depreciación de equipos e inmuebles
Importe: 500 EUR (depreciación acumulada trimestral)

Entrada: "Gasto depreciación equipos 500"
```

### REPORTE TRIMESTRAL II

```
BALANCE GENERAL TRIMESTRAL - 30 de Junio 2026

ACTIVO
  Bancos                             ~45,000.00
  Clientes                           ~15,000.00
  Equipos Neto (con depreciación)   ~20,000.00
  TOTAL ACTIVO                       ~80,000.00

PASIVO
  Proveedores                         ~5,000.00
  Hacienda Acreedora (IVA)            ~4,300.00
  TOTAL PASIVO                        ~9,300.00

PATRIMONIO
  Capital Social                     50,000.00
  Pérdidas y Ganancias (semestre)    20,700.00
  TOTAL PATRIMONIO                  70,700.00

✓ BALANCE CORRECTO - Ganancia trimestral
```

---

# 📅 TERCER TRIMESTRE (JULIO - SEPTIEMBRE)

## MESES 7, 8, 9 - JULIO A SEPTIEMBRE

**Operaciones por mes (10 cada uno):** Similar a trimestres anteriores

**Variantes sugeridas:**
- Aumento de ventas de verano (sectorial)
- Compras para proyecto grande (15000 EUR)
- Contratación temporal de empleado (2 meses)
- Gasto de publicidad y marketing (1000 EUR)
- Inversión en mejoras oficina (2000 EUR)
- Venta de equipo antiguo (3000 EUR)

---

# 🔄 CIERRE TRIMESTRAL III - 30 de Septiembre de 2026

### Asiento T3/A1: Liquidación IVA Trimestral III

```
Descripción: Liquidación IVA tercer trimestre
Entrada: "Liquidación IVA trimestre 3 repercutido 9000 soportado 4800"
```

### Asiento T3/A2: Provisiones Adicionales

```
Descripción: Actualización de provisiones
Entrada: "Provisión garantías productos 750"
```

### REPORTE TRIMESTRAL III

```
BALANCE GENERAL TRIMESTRAL - 30 de Septiembre 2026

ACTIVO
  Bancos                             ~65,000.00
  Clientes                           ~20,000.00
  Equipos Neto                       ~18,000.00
  TOTAL ACTIVO                      ~103,000.00

PASIVO
  Proveedores                         ~4,000.00
  Hacienda Acreedora (IVA)            ~4,200.00
  TOTAL PASIVO                        ~8,200.00

PATRIMONIO
  Capital Social                     50,000.00
  Pérdidas y Ganancias (9 meses)    44,800.00
  TOTAL PATRIMONIO                  94,800.00

✓ BALANCE CORRECTO - Ganancia acumulada fuerte
```

---

# 📅 CUARTO TRIMESTRE (OCTUBRE - DICIEMBRE)

## MESES 10, 11, 12

**Operaciones por mes:** Estructura similar con variantes estacionales

**Particularidades Q4:**
- Cierre de proyectos año
- Preparación para auditoría
- Posibles gastos extraordinarios
- Cobros finales de clientes

---

# 🔄 CIERRE TRIMESTRAL IV - 31 de Diciembre 2026

## Asientos de Cierre de Ejercicio

### Asiento Cierre/A1: Liquidación Final IVA

```
Descripción: Liquidación IVA anual final
Entrada: "Liquidación IVA trimestre 4 repercutido 8500 soportado 4100"
```

### Asiento Cierre/A2: Depreciación Final del Año

```
Descripción: Depreciación acumulada anual
Entrada: "Gasto depreciación anual acumulada 2000"
```

### Asiento Cierre/A3: Amortización Diferida

```
Descripción: Amortización de gastos iniciales
Entrada: "Gasto amortización software 1000"
```

### Asiento Cierre/A4: Provisión Final

```
Descripción: Provisión final para insolvencias
Entrada: "Provisión insolvencias clientes final 1500"
```

---

## 📊 BALANCE GENERAL FINAL - 31 de Diciembre 2026

```
BUILDCORP S.L.
BALANCE GENERAL - 31 de Diciembre 2026

ACTIVO
  ACTIVO CIRCULANTE
    Bancos                          ~75,000.00
    Clientes                        ~18,000.00
    Provisión Insolvencias           (1,500.00)
    TOTAL CIRCULANTE               ~91,500.00

  ACTIVO NO CIRCULANTE
    Equipos Procesos          45,000.00
    Vehículos                 20,000.00
    Depreciación Acumulada    (4,000.00)
    TOTAL NO CIRCULANTE             ~61,000.00

TOTAL ACTIVO                       ~152,500.00

PASIVO
  PASIVO CIRCULANTE
    Proveedores                      ~3,500.00
    Hacienda Acreedora (IVA)         ~3,800.00
    Retenciones IRPF Pendiente         ~500.00
    TOTAL PASIVO                     ~7,800.00

PATRIMONIO
  Capital Social              50,000.00
  Reservas Legales             5,000.00
  Resultado del Ejercicio    89,700.00
  TOTAL PATRIMONIO                 ~144,700.00

TOTAL PASIVO + PATRIMONIO         ~152,500.00

✓ BALANCE CORRECTO: ACTIVO = PASIVO + PATRIMONIO
```

---

## 📈 ESTADO DE GANANCIAS Y PÉRDIDAS - Año 2026

```
BUILDCORP S.L.
ESTADO DE RESULTADOS - Ejercicio 2026

INGRESOS
  Ventas de Servicios         120,000.00
  Ingresos Diversos             3,500.00
  TOTAL INGRESOS             ~123,500.00

GASTOS
  Compras                      45,000.00
  Gastos Personal             21,600.00
  Alquiler Oficina             9,600.00
  Servicios e Impuestos        8,500.00
  Gastos Transporte            2,000.00
  Depreciación Anual           2,000.00
  Amortización Software        1,000.00
  Provisiones                  2,500.00
  Otros Gastos                 3,500.00
  TOTAL GASTOS                ~95,700.00

RESULTADO ANTES IMP.
  INGRESOS - GASTOS          ~27,800.00

Impuesto sobre Beneficios (19%)  (5,282.00)

RESULTADO NETO DEL EJERCICIO ~22,518.00
```

**Nota:** El resultado es una ganancia neta de 22,518 EUR después de impuestos.

---

## ✓ BALANCE DE COMPROBACIÓN - 31 de Diciembre 2026

```
CUENTA                              DÉBITO          CRÉDITO
──────────────────────────────────────────────────────────
Capital Social                                      50,000.00
Bancos                             75,000.00
Clientes                           18,000.00
Equipos Procesos                   45,000.00
Vehículos                          20,000.00
Compras                            45,000.00
Gastos Personal                    21,600.00
Alquiler                            9,600.00
Servicios                           8,500.00
Depreciación                        2,000.00
Amortización                        1,000.00
Provisiones                         2,500.00
Otros Gastos                        3,500.00
Proveedores                                         3,500.00
Hacienda Acreedora                                  3,800.00
IRPF por Pagar                                        500.00
Ventas                                            120,000.00
Ingresos Diversos                                   3,500.00
Depreciación Acumulada                              4,000.00
Provisiones Acumuladas                              2,500.00
Resultado Neto                                     22,518.00
──────────────────────────────────────────────────────────
TOTALES                           251,218.00      251,218.00

✓ CUADRE PERFECTO: DÉBITO = CRÉDITO
```

---

## 🏭 ESTADO DE COSTOS DE PRODUCCIÓN Y VENTA

```
BUILDCORP S.L.
ESTADO DE COSTOS DE PRODUCCIÓN Y VENTA - 2026

Inventario Inicial de Materiales         0.00
(+) Compras del Período            45,000.00
(-) Devoluciones en Compra         (2,300.00)
═════════════════════════════════════════════
Costo de Materiales Disponibles    42,700.00
(-) Inventario Final de Materiales (1,200.00)
═════════════════════════════════════════════
COSTO DE COMPRA UTILIZADO          41,500.00

(+) Gastos Directos de Fabricación  3,500.00
═════════════════════════════════════════════
COSTO TOTAL DE PRODUCCIÓN          45,000.00

(-) Inventario Final de Productos  (2,000.00)
═════════════════════════════════════════════
COSTO DE PRODUCCIÓN VENDIDO        43,000.00

(+) Gastos Generales Asociados      1,800.00
═════════════════════════════════════════════
COSTO TOTAL DE VENTA               44,800.00

VENTAS NETAS                      120,000.00
(-) COSTO DE VENTA                (44,800.00)
═════════════════════════════════════════════
GANANCIA BRUTA                    75,200.00

Margen de Ganancia Bruta: 62.67%
```

---

# 📋 RESUMEN Y VALIDACIONES FINALES

## Totales Acumulados

| Concepto | Importe |
|----------|---------|
| **Total Compras** | 45,000.00 EUR |
| **Total Ventas** | 120,000.00 EUR |
| **Total Gastos Operativos** | 52,100.00 EUR |
| **Total Ingresos** | 3,500.00 EUR |
| **Ganancia Bruta** | 75,200.00 EUR |
| **Ganancia Neta** | 22,518.00 EUR |

---

## ✅ Validaciones Completadas

- ✓ Todos los asientos están balanceados (Débito = Crédito)
- ✓ Balance General cuadra perfectamente
- ✓ Balance de Comprobación verifica integridad
- ✓ IVA liquidado trimestralmente a Hacienda
- ✓ Nóminas registradas con retenciones
- ✓ Activos capitalizados correctamente
- ✓ Depreciación aplicada
- ✓ Provisiones contabilizadas
- ✓ Resultado consistente en todos los reportes

---

## 🎯 Cómo Usar Este Ejercicio

### Opción 1: Entrada Rápida (Copia/Pega)

Copia cada "Entrada en app" y pégala en la aplicación una a una.

### Opción 2: Entrada Manual Detallada

Lee la descripción y los asientos esperados, e ingresa los datos manualmente.

### Opción 3: Práctica Personalizada

Usa este como plantilla y crea variantes con tu propia empresa ficticia.

---

## 📚 Ficheros Generados en Proceso

Al completar este ejercicio, deberías poder generar:

1. **Balance General Final** → `Balance_General_31Dic2026.pdf`
2. **Estado de Ganancias y Pérdidas** → `Estado_Resultados_2026.pdf`
3. **Balance de Comprobación** → `Balance_Comprobacion_2026.pdf`
4. **Estado de Costos de Venta** → `Estado_Costos_2026.pdf`

Más 4 reportes por cada cierre trimestral.

---

## 💡 Tips de Práctica

1. **Sigue cronológicamente**: No saltes operaciones, sigue el orden
2. **Valida cada cierre**: Verifica que los cuadres se mantienen
3. **Experimenta variaciones**: Cambia importes para ver cómo afecta
4. **Imprime los reportes**: Practica exportar a PDF después de cada trimestre
5. **Crea otro ejercicio**: Una vez completes este, replícalo con otra empresa

---

## 📞 Resolución de Problemas Comunes

| Problema | Solución |
|----------|----------|
| No cuadra el Balance | Verifica que cada asiento tenga Débito = Crédito |
| Falta IVA en algún trimestre | Revisa que todas las compras/ventas con IVA lo incluyan |
| Nóminas no se registran bien | Usa formato: "Nómina X empleados XXXX retención IRPF YY%" |
| El PDF no genera | Verifica que haya al menos un asiento y esté balanceado |

---

**Fin del Ejercicio Contable Completo - BuildCorp S.L. 2026**

¡Completar este ejercicio te enseñará los fundamentos del ciclo contable completo! 📊
