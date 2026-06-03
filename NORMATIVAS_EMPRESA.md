# 📋 NORMATIVAS Y TIPOS DE EMPRESA - Guía Completa

## Sistema de Detección Automática de Tipo de Empresa

Tu aplicación **detecta automáticamente** el tipo de empresa según las operaciones registradas y **muestra los libros contables obligatorios** según normativas españolas.

---

## 🏢 Tipos de Empresa Detectados

### **1. MICROEMPRESA**

#### **Criterios de Detección**
- Menos de 20 cuentas activas
- Sin nóminas registradas
- Sin activos fijos significativos
- Operaciones básicas

#### **Limitaciones Legales (PGC)**
- Ingresos anuales: < €600,000
- Balance: < €300,000
- Empleados: < 10

#### **Libros Obligatorios**

| Libro | Obligatorio | Descripción | Tu App |
|-------|-----------|-----------|---------|
| Diario | ✅ SÍ | Orden cronológico de operaciones | 📚 Genera |
| Mayor | ✅ SÍ | Clasificación por cuentas | 📚 Genera |
| Balance Comprobación | ✅ SÍ | Validación débito = crédito | 📊 Genera |
| Inventarios y Cuentas Anuales | ✅ SÍ | Balance General, P&G | 📊 Genera |

#### **Información Fiscal Adicional**
- IVA: Si factura > €1,500/trimestre, debe presentar
- Retención IRPF: Solo si tiene trabajadores en nómina
- Impuesto sobre Sociedades: Declaración anual

---

### **2. PYME - PEQUEÑA/MEDIANA EMPRESA CON EMPLEADOS**

#### **Criterios de Detección**
- Códigos 640-642 (Gastos Personal / Nóminas)
- Más de 10 cuentas activas
- Movimientos de nomina detectados

#### **Limitaciones Legales**
- Ingresos: €600,000 - €50,000,000
- Balance: €300,000 - €25,000,000
- Empleados: 10 - 250

#### **Libros Obligatorios**

| Libro | Obligatorio | Descripción |
|-------|-----------|-----------|
| **Libros Básicos (4)** | ✅ SÍ | Diario, Mayor, Comprobación, Inventarios |
| **Nóminas** | ✅ SÍ | Registro de salarios y retenciones |
| **Afiliación SS** | ✅ SÍ | Documentación de Seguridad Social |
| **Retenciones IRPF** | ✅ SÍ | Registro de retenciones mensuales |
| **IVA Intracomunitario** | ⚠️ SI VENDE | Registro de operaciones comunitarias |

#### **Información Fiscal Adicional**

```
IMPUESTO SOBRE LA RENTA (IRPF):
• Retención mensual: 15-19% según convenio
• Presentación: Mensual a Hacienda
• Declaración anual: Certificado de retenciones

SEGURIDAD SOCIAL:
• Aportación empresarial: ~29.9% del salario
• Aportación trabajador: ~6.35% del salario
• Presentación: Mensual a Tesorería SS

IMPUESTO SOBRE SOCIEDADES:
• Tipo general: 25% de beneficio
• PYMES reducción: 19% primeros €300,000
• Declaración anual: Presentación en abril
```

#### **Formato de Nómina en Tu App**
```
Entrada: "Nómina empleado 1800 bruto retención IRPF 15%"

Asientos Automáticos:
  Débito:  Gastos Personal (640)        1,800.00
  Crédito: Bancos (572)                 1,530.00
  Crédito: Retención IRPF a Pagar        270.00
```

---

### **3. EMPRESA COMERCIAL**

#### **Criterios de Detección**
- Códigos 600-620 (Compras)
- Códigos 700-710 (Ventas)
- Códigos 472-477 (IVA Soportado/Repercutido)
- Más de 20 cuentas activas

#### **Limitaciones Legales**
- Puede ser cualquier tamaño
- Clasificación por volumen de ventas

#### **Libros Obligatorios**

| Libro | Obligatorio | Descripción |
|-------|-----------|-----------|
| **Libros Básicos (4)** | ✅ SÍ | Diario, Mayor, Comprobacion, Inventarios |
| **Registro de Compras** | ✅ SÍ | Para control de IVA soportado |
| **Registro de Ventas** | ✅ SÍ | Para control de IVA repercutido |
| **IVA** | ✅ SÍ | Liquidación trimestral |
| **Inventario de Almacén** | ✅ SÍ | Existencias al cierre |

#### **Información Fiscal Adicional**

```
IVA (IMPUESTO SOBRE VALOR AÑADIDO):
• Tipo general: 21%
• Tipo reducido: 10%
• Tipo superreducido: 4%

LIQUIDACIÓN:
• Trimestral (obligatorio)
• Mensual (si ingresos > €600,000/año)
• IVA a pagar = IVA Repercutido - IVA Soportado

REGISTRO OBLIGATORIO:
• Compras: Detalles de cada factura recibida
• Ventas: Detalles de cada factura emitida
• Retenciones: Control de IRPF en compras
```

#### **Validación de IVA en Tu App**

```
Libro Mayor - Cuentas IVA:
  Código 472: IVA Soportado (Compras) - Saldo DEUDOR
  Código 477: IVA Repercutido (Ventas) - Saldo ACREEDOR
  
Liquidación trimestral:
  IVA a Pagar = 477 (Repercutido) - 472 (Soportado)
  Si resultado > 0 → Pagar a Hacienda
  Si resultado < 0 → Compensar en próximo trimestre
```

---

### **4. EMPRESA INDUSTRIAL**

#### **Criterios de Detección**
- Códigos 221-223 (Equipos, Instalaciones, Maquinaria)
- Códigos 300-399 (Existencias de Producto)
- Códigos 600-610 (Materias Primas)
- Depreciación de activos fijos

#### **Limitaciones Legales**
- Balance > €25,000,000 (generalmente)
- Empleados: Generalmente > 50

#### **Libros Obligatorios**

| Libro | Obligatorio | Descripción |
|-------|-----------|-----------|
| **Libros Básicos (4)** | ✅ SÍ | Diario, Mayor, Comprobación, Inventarios |
| **Bienes de Inversión** | ✅ SÍ | Registro de activos fijos |
| **Control de Inventarios** | ✅ SÍ | Existencias de materias primas |
| **Productos Terminados** | ✅ SÍ | Control de inventario final |
| **Costos de Producción** | ✅ SÍ | Hoja de costos por lote |
| **Nóminas y SS** | ✅ SÍ | Gastos de personal |
| **Registro IVA** | ✅ SÍ | Compras y ventas |

#### **Información Fiscal Adicional**

```
DEPRECIACIÓN DE ACTIVOS:
• Equipos: 10% anual (10 años)
• Construcciones: 2% anual (50 años)
• Maquinaria: 15% anual (6.67 años)
• Vehículos: 16.66% anual (6 años)

MÉTODO: Depreciación lineal
Fórmula: Gasto Anual = Valor Inicial / Años Útiles

EJEMPLO:
  Compra máquina: €10,000
  Vida útil: 10 años
  Depreciación anual: €1,000
  Asiento: Débito Gasto Depreciación (631) - €1,000
           Crédito Depreciación Acumulada (282) - €1,000

ESTADO DE COSTOS:
• Incluir en reportes
• Separar costos de producción
• Calcular costo de venta
```

---

## 🔍 ¿Cómo Detecta Tu Aplicación el Tipo de Empresa?

### **Algoritmo de Detección**

```javascript
1. Escanear códigos de cuentas en operaciones
2. Buscar patrones:
   - ¿Tiene nóminas? (640-642)
   - ¿Compra? (600-620)
   - ¿Vende? (700-710)
   - ¿Tiene activos? (221-223)
3. Contar total de cuentas activas
4. Clasificar en tipo
5. Mostrar libros obligatorios
```

### **Ejemplo: Detección de PYME con Empleados**

```
Operaciones ingresadas:
1. Compra mercaderías 1000 IVA 21%  → Detecta: Código 600
2. Venta servicios 5000              → Detecta: Código 700
3. Nómina empleado 1800              → Detecta: Código 640 ✓ EMPLEADOS

Cuentas detectadas: 15 cuentas activas
Análisis: 640 (nómina) + compras + ventas

Clasificación: PYME - Empresa con Empleados

Libros Obligatorios mostrados:
✓ Libro Diario
✓ Libro Mayor
✓ Balance de Comprobación
✓ Inventarios y Cuentas Anuales
✓ Registro de Nóminas
✓ Afiliación Seguridad Social
✓ Retenciones IRPF
```

---

## 📚 Libros por Tipo de Empresa - Comparativa

```
                      Micro  PYME  Comercial  Industrial
                      -----  ----  ---------  ----------
Libro Diario           ✅    ✅      ✅        ✅
Libro Mayor            ✅    ✅      ✅        ✅
Balance Comprobación   ✅    ✅      ✅        ✅
Inventarios            ✅    ✅      ✅        ✅
Nóminas                ❌    ✅      ⚠️        ✅
IVA Compras            ⚠️    ✅      ✅        ✅
IVA Ventas             ⚠️    ✅      ✅        ✅
Bienes Inversión       ⚠️    ⚠️      ⚠️        ✅
Costos de Producción   ❌    ❌      ❌        ✅

Leyenda:
✅ = Obligatorio
⚠️ = Condicional (según volumen/tipo)
❌ = No aplica
```

---

## 🎯 Información Mostrada al Detectar Tipo de Empresa

### **Comando: "📋 Libros Obligatorios"**

Cuando haces clic en el botón, tu app muestra:

```
📚 Tipo de Empresa Detectada: PYME - Empresa con Empleados

Libros Obligatorios según normativa fiscal:
✓ Libro Diario (Obligatorio para TODAS)
✓ Libro Mayor (Obligatorio para TODAS)
✓ Balance de Comprobación (Obligatorio)
✓ Inventarios y Cuentas Anuales (Obligatorio)
✓ Registro de Nóminas y Seguridad Social
✓ Registro de Compras y Ventas para IVA

Cuentas registradas: 25
```

---

## ⚠️ Cambios de Clasificación

Tu aplicación reclasifica automáticamente si cambias operaciones:

```
Situación 1: Solo gastos y clientes
→ Clasificación: Microempresa

Después ingresas: "Nómina empleado 2000"
→ Reclasificación: PYME con Empleados

Después ingresas: "Compra activo fijo 50000"
→ Reclasificación: Empresa Industrial
```

---

## 📋 Checklist por Tipo de Empresa

### **MICROEMPRESA**

```
Libros a generar:
□ Libro Mayor en PDF
□ Balance General
□ Estado de Resultados
□ Balance de Comprobación

Documentación:
□ Todas facturas de clientes
□ Todas facturas de proveedores
□ Tickets bancarios
□ Declaración de IVA (si aplica)
```

### **PYME CON EMPLEADOS**

```
Libros a generar:
□ Libro Mayor en PDF
□ Balance General
□ Estado de Resultados
□ Nóminas mensuales
□ Afiliación a SS
□ Registro IRPF

Documentación:
□ Contratos de empleados
□ Certificados SS
□ Boletines de cotización
□ Certificados de retención
□ Declaración anual de IRPF
```

### **EMPRESA COMERCIAL**

```
Libros a generar:
□ Libro Mayor en PDF
□ Registro de Compras
□ Registro de Ventas
□ IVA (liquidación trimestral)
□ Balance General
□ Estado de Resultados

Documentación:
□ Facturas de ventas
□ Facturas de compras
□ Declaración de IVA
□ Libro de Inventarios
```

### **EMPRESA INDUSTRIAL**

```
Libros a generar:
□ Libro Mayor en PDF
□ Registro Bienes Inversión
□ Control de Inventarios
□ Hoja de Costos
□ Nóminas y SS
□ IVA
□ Balance General
□ Estado de Resultados y Costos

Documentación:
□ Todos los anteriores
□ Fichas de activos
□ Inventarios finales
□ Cálculos de depreciación
```

---

## 🚀 Cómo Usar Esta Información en Tu App

### **Paso 1: Ingresa Tus Operaciones**

```
Compra mercaderías 1000 IVA 21%
Venta servicios 2000
Pago nómina 1500
...
```

### **Paso 2: Haz Clic en "📋 Libros Obligatorios"**

La app detecta automáticamente:
- Tu tipo de empresa
- Cuentas registradas
- Libros que necesitas

### **Paso 3: Genera Todos los Reportes**

```
📚 Libro Mayor → PDF
📊 Balance General → PDF
📈 P&G → PDF
✓ Balance Comprobación → PDF
🏭 Costos de Venta → PDF (si aplica)
```

### **Paso 4: Archiva y Presenta**

- Todos en carpeta histórica
- Listo para auditoría
- Cumple con normativas

---

## 📞 Contacto y Asesoría

Para más información sobre normativas:
- **Ministerio de Hacienda**: hacienda.gob.es
- **AEAT (Agencia Tributaria)**: aeat.es
- **Asesor Fiscal**: Consulta con profesional

---

**Guía de Normativas - Copilot Financiero 2.0**

*Última actualización: 3 de junio de 2026*
*Válido para ejercicios fiscales españoles*
