# 📚 LIBRO MAYOR Y NORMATIVAS CONTABLES

## Sobre el Libro Mayor

El **Libro Mayor** es uno de los libros fundamentales de la contabilidad según las normativas internacionales y españolas (PGC - Plan General de Contable).

---

## 📖 ¿Qué es el Libro Mayor?

### **Definición**

El Libro Mayor es un registro contable que agrupa y ordena todas las cuentas contables del plan de cuentas, con el registro de sus movimientos debidos a las operaciones contables realizadas en el período.

### **Objetivos del Libro Mayor**

1. **Clasificar** todos los movimientos por cuenta
2. **Summarizar** débitos y créditos por cuenta
3. **Calcular** el saldo de cada cuenta
4. **Facilitar** el análisis y auditoría
5. **Cumplir** con normativas fiscales

---

## 📋 Estructura del Libro Mayor (PGC)

En el sistema que genera tu aplicación, cada cuenta contiene:

```
CUENTA: 600 - Compras
┌────────────────────────────────────┐
│ Fecha  │ Descripción  │ D │ H │ Sdo │
├────────────────────────────────────┤
│ 1/1/26 │ Compra ACME  │1000│  │1000│
│ 2/1/26 │ Compra Tech  │500 │  │1500│
│ 5/1/26 │ Devolución   │    │200│1300│
└────────────────────────────────────┘

Totales:  Debe=1500  Haber=200  Saldo=1300 (DEUDOR)
```

### **Columnas del Libro Mayor**

| Columna | Descripción |
|---------|-----------|
| **Fecha** | Fecha del asiento contable |
| **Descripción** | Descripción de la operación |
| **Debe (D)** | Movimientos al débito |
| **Haber (H)** | Movimientos al haber |
| **Saldo** | Acumulado (Debe - Haber) |

---

## 🗂️ Tipos de Cuentas en el Libro Mayor

### **1. Cuentas de Activo**
```
Código: 2xx, 3xx, 4xx, 5xx
Ejemplos:
• 210 - Deuda LP
• 430 - Clientes
• 572 - Bancos
• 571 - Caja

Saldo Normal: DEUDOR (Débito > Crédito)
```

### **2. Cuentas de Pasivo**
```
Código: 4xx (parte), 10x
Ejemplos:
• 100 - Capital Social
• 400 - Proveedores
• 410 - Acreedores

Saldo Normal: ACREEDOR (Crédito > Débito)
```

### **3. Cuentas de Patrimonio**
```
Código: 1xx
Ejemplos:
• 100 - Capital Social
• 121 - Ganancias Retenidas

Saldo Normal: ACREEDOR
```

### **4. Cuentas de Ingresos**
```
Código: 7xx, 76x, 77x
Ejemplos:
• 700 - Ventas
• 760 - Ingresos Financieros

Saldo Normal: ACREEDOR
```

### **5. Cuentas de Gastos**
```
Código: 6xx
Ejemplos:
• 600 - Compras
• 640 - Gastos de Personal

Saldo Normal: DEUDOR
```

---

## 🔄 De Libro Diario a Libro Mayor

### **Proceso Contable**

```
1. Operación Realizada
   ↓
2. Registro en Libro Diario (cronológico)
   ↓
3. Trasferencia a Libro Mayor (por cuenta)
   ↓
4. Cálculo de Saldos
   ↓
5. Balance de Comprobación
   ↓
6. Estados Financieros
```

### **Ejemplo Práctico**

**Asiento en Libro Diario:**
```
Fecha: 3 de enero 2026
Descripción: Compra mercaderías proveedor ACME

  Débito:   Compras (600)              1,000.00
  Crédito:  Proveedores (400)                  1,000.00
```

**Trasferencia a Libro Mayor:**

```
Cuenta 600 - Compras          │ Cuenta 400 - Proveedores
─────────────────────────────┼──────────────────────────
Debe    Haber  Saldo         │ Debe    Haber  Saldo
─────────────────────────────┼──────────────────────────
1000.00   -    1000.00 (D)   │   -    1000.00 1000.00 (A)
```

---

## 📊 Características del Libro Mayor Generado

Tu aplicación genera automáticamente un Libro Mayor en PDF con:

### **✓ Encabezado General**
- Título: LIBRO MAYOR
- Fecha de generación
- Tipo de empresa detectada
- Período reportado

### **✓ Resumen General**
- Total de cuentas registradas
- Total de movimientos
- Estado de balance
- Período de cobertura

### **✓ Para Cada Cuenta**
- Código PGC y nombre de cuenta
- Todos los movimientos en orden cronológico
- Detalles de débito y crédito
- Totales parciales
- Saldo final (indicando DEUDOR o ACREEDOR)

### **✓ Validaciones**
- Verificación de integridad
- Indicador de cuenta balanceada
- Saldo clasificado correctamente

---

## 📚 Libros Obligatorios según Normativa

Tu aplicación detecta automáticamente el tipo de empresa y muestra los libros obligatorios.

### **Para TODAS las Empresas:**

✅ **Libro Diario** (Obligatorio)
- Registro cronológico de operaciones
- Incluye todos los asientos
- Copia: Aplicación

✅ **Libro Mayor** (Obligatorio)
- Registro clasificado por cuenta
- Agrupa operaciones de la misma cuenta
- Copia: Aplicación (genera PDF)

✅ **Balance de Comprobación** (Obligatorio)
- Resumen de débitos y créditos
- Validación: Débito = Crédito
- Copia: Aplicación (genera PDF)

✅ **Inventarios y Cuentas Anuales** (Obligatorio)
- Balance General
- Estado de Resultados
- Copia: Aplicación (genera PDF)

### **Para Microempresas:**

Los 4 libros anteriores (si ingresos < €600,000/año)

### **Para PYMES con Empleados:**

Además de lo anterior:
- 📋 **Registro de Nóminas** (Obligatorio)
- 📋 **Libro de Seguridad Social** (Obligatorio)
- 📋 **Registro de Retenciones IRPF**

### **Para Empresas Comerciales:**

Además de lo anterior:
- 📋 **Libro de Registro de Compras** (Obligatorio - IVA)
- 📋 **Libro de Registro de Ventas** (Obligatorio - IVA)
- 📋 **Declaración de IVA**

### **Para Empresas Industriales:**

Además de lo anterior:
- 📋 **Libro de Bienes de Inversión** (Obligatorio)
- 📋 **Registro de Activos Fijos**
- 📋 **Cálculo de Depreciación**

---

## 🎯 Cómo Generar el Libro Mayor

### **En tu Aplicación**

1. **Ingresa operaciones contables** en el chat
   - Ejemplo: "Compra mercaderías 1200 IVA 21%"

2. **Haz clic en "📚 Libro Mayor"**
   - Se generará automáticamente

3. **Se descarga PDF** con nombre:
   - `Libro_Mayor.pdf`

4. **Abre y verifica:**
   - Todas tus cuentas con movimientos
   - Saldos calculados correctamente
   - Listo para auditoría o impresión

---

## 🔍 Interpretación del Libro Mayor

### **Cómo Leer los Saldos**

```
Saldo DEUDOR (positivo):
• Activos (Bancos, Clientes) → ✓ Normal
• Gastos (Compras) → ✓ Normal
• Pasivos → ❌ Revisar (debería ser acreedor)

Saldo ACREEDOR (negativo):
• Pasivos (Proveedores) → ✓ Normal
• Patrimonio (Capital) → ✓ Normal
• Ingresos (Ventas) → ✓ Normal
• Activos → ❌ Revisar (debería ser deudor)
```

### **Ejemplo de Análisis**

```
Cuenta 572 - Bancos
Saldo: 5,000.00 EUR (DEUDOR) ✓ Correcto
→ La empresa tiene 5,000 en bancos

Cuenta 400 - Proveedores
Saldo: 2,500.00 EUR (ACREEDOR) ✓ Correcto
→ La empresa debe 2,500 a proveedores

Cuenta 600 - Compras
Saldo: 8,000.00 EUR (DEUDOR) ✓ Correcto
→ La empresa ha comprado por 8,000

Cuenta 700 - Ventas
Saldo: 12,000.00 EUR (ACREEDOR) ✓ Correcto
→ La empresa ha vendido por 12,000
```

---

## 📋 Detección Automática de Tipo de Empresa

Tu aplicación analiza los asientos y detecta:

### **Indicadores Analizados**

| Indicador | Detecta |
|-----------|---------|
| Código 640-642 | Nóminas (Empleados) |
| Código 600-620 | Compras (Comercial) |
| Código 700-710 | Ventas (Comercial) |
| Código 221-223 | Activos Fijos (Industrial) |
| Código 472-477 | IVA (Comercial) |

### **Tipos de Empresa Identificadas**

| Tipo | Criterios | Libros Obligatorios |
|------|----------|-------------------|
| **Microempresa** | < 20 cuentas | 4 libros básicos |
| **PYME + Empleados** | Has nóminas | +3 libros laborales |
| **Comercial** | Compra + Venta | +2 libros IVA |
| **Industrial** | Tiene activos fijos | +1 libro bienes inversión |

---

## ✅ Checklist de Auditoría - Libro Mayor

Antes de considerar tu contabilidad finalizada:

```
□ Todas las cuentas tienen movimientos registrados
□ Cada cuenta muestra Debe, Haber y Saldo
□ Los saldos tienen la clasificación correcta (D/A)
□ Total Débitos = Total Créditos
□ Todas las operaciones están registradas
□ No hay cuentas vacías sin movimientos
□ Fechas están en orden cronológico
□ Descripciones son claras y legibles
□ El PDF se genera sin errores
□ Impresión es legible y profesional
```

---

## 🔒 Normativas y Cumplimiento

Tu sistema genera libros conforme a:

✓ **Plan General de Contable (PGC)** - España
✓ **Normas Internacionales de Contabilidad (NIIF)**
✓ **Ley de Contabilidad Española** (Art. 29)
✓ **Código Tributario** (IVA, IRPF, IS)
✓ **Orden de Registro de Libros** (Ministerio de Hacienda)

---

## 💡 Mejores Prácticas

### **Al Generar el Libro Mayor**

✅ **Hazlo regularmente**
- Mensual: Al cierre de mes
- Trimestral: En cierres fiscales
- Anual: En auditoría

✅ **Verifica integridad**
- Compara con Libro Diario
- Valida totales
- Revisa saldos

✅ **Mantén respaldos**
- Exporta PDF
- Guarda copias digitales
- Archiva en carpeta histórica

✅ **Usa para análisis**
- Identifica cuentas con anomalías
- Detecta errores temprano
- Facilita auditoría

---

## 📞 Preguntas Frecuentes

**P: ¿Es obligatorio generar el Libro Mayor?**
R: Sí, según PGC y normativas españolas. Es fundamental.

**P: ¿Cuál es la diferencia con el Libro Diario?**
R: Diario = orden cronológico. Mayor = orden por cuenta.

**P: ¿Qué significa saldo DEUDOR?**
R: Más débitos que créditos. Normal en activos y gastos.

**P: ¿Se puede generar automáticamente?**
R: Sí. Tu aplicación lo genera directamente en PDF.

**P: ¿Necesito imprimirlo?**
R: Legalmente es recomendable tener copia física archivada.

**P: ¿Es auditable?**
R: Completamente. Cumple con normativas de auditoría.

---

**Documentación de Libro Mayor - Copilot Financiero 2.0**

*Última actualización: 3 de junio de 2026*
