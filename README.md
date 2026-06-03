# 🤖 Copilot Financiero 2.0

**Aplicación de Contabilidad Inteligente Dirigida por IA**

Una aplicación web que funciona como un software de contabilidad profesional (similar a Software del Sol) pero automatizado mediante Copilot. La IA analiza descripciones naturales de operaciones y genera automáticamente los asientos contables correctos.

---

## 📋 Características Principales

✅ **Generación Automática de Asientos**: Describe la operación en lenguaje natural y el sistema genera automáticamente el débito y crédito  
✅ **Inteligencia de IA Mejorada**: Parser avanzado que reconoce operaciones contables, montos, IVA/IGIC  
✅ **Validación Contable Real**: Verifica balance, NIF para IVA, códigos PGC  
✅ **Libro Diario en Tiempo Real**: Visualiza todos los asientos con estado de balance  
✅ **Auditoría Completa**: Registro de creación, cambios y validaciones  
✅ **Plantillas Reutilizables**: Guarda modelos de operaciones frecuentes  
✅ **Interfaz Moderna**: Diseño oscuro profesional con feedback visual  

---

## 🚀 Cómo Usar

### Ejemplos de Operaciones Soportadas

#### 1. **COMPRA** (genera débito en 600 y crédito en 400)
```
Compra mercaderías 1200 IVA 21% proveedor ACME nif A12345678
```
→ Genera: Compras 1.200 + IVA 252 | Proveedores 1.452

#### 2. **VENTA** (genera débito en 430 y crédito en 700)
```
Venta servicios 5000 IVA 21% cliente XYZ
```
→ Genera: Clientes 6.050 | Ventas 5.000 + IVA 1.050

#### 3. **PAGO** (transfiere de proveedores a bancos)
```
Pago factura 500 proveedor ACME
```
→ Genera: Proveedores 500 | Bancos 500

#### 4. **COBRO** (transfiere de clientes a bancos)
```
Cobro cliente XYZ 1000
```
→ Genera: Bancos 1.000 | Clientes 1.000

#### 5. **GASTO** (genera débito en 629 y crédito en 572)
```
Gasto teléfono 50 IVA 21%
```
→ Genera: Gastos 50 + IVA 10.50 | Bancos 60.50

---

## 🎯 Operaciones Reconocidas

| Palabra Clave | Tipo | Cuentas Usadas |
|---|---|---|
| compra, adquisición | COMPRA | 600/472 → 400 |
| venta, factura cliente | VENTA | 430 → 700/477 |
| pago, transferencia | PAGO | 400 → 572 |
| cobro, ingreso, recibido | COBRO | 572 → 430 |
| devolución, devuelto | DEVOLUCIÓN | 701/477 → 430 |
| gasto, factura de gasto | GASTO | 629/472 → 572 |

---

## 📊 Estructura Contable (Plan General Contable)

### Cuentas de Balance
- **100** - Capital Social
- **210** - Deuda a Largo Plazo
- **400** - Proveedores
- **430** - Clientes
- **472** - IVA Soportado
- **477** - IVA Repercutido
- **572** - Bancos
- **571** - Caja

### Cuentas de Ingresos/Gastos
- **600** - Compras
- **629** - Gastos Varios
- **700** - Ventas
- **720** - Alquileres
- **760** - Ingresos Financieros

---

## 🔍 Validaciones Automáticas

✓ **Balance**: Verifica que débito = crédito (con tolerancia de 0.01)  
✓ **NIF**: Requiere NIF cuando hay operaciones con IVA  
✓ **PGC**: Valida que todas las cuentas tengan código contable válido  
✓ **Confianza**: Indica el % de confianza en la interpretación de la operación  

---

## 💡 Consejos de Uso

1. **Sé específico**: Menciona el tipo de operación (compra, venta, pago, cobro)
2. **Incluye montos**: La IA necesita los números para generar asientos
3. **Especifica IVA**: Incluye "IVA 21%" o deja que use el 21% por defecto
4. **Terceros**: Menciona "proveedor NOMBRE" o "cliente NOMBRE"
5. **NIF**: Agrega "nif A12345678" para operaciones con impuesto

---

## 📝 Ejemplos de Operaciones Complejas

```
Compra mercaderías 2500 IVA 21% incluido a proveedor PEPE GARCÍA nif B87654321
```
→ Calcula base: 2.500 / 1.21 = 2.065 | IVA = 435 | Total = 2.500

```
Devolución de venta 300 IVA 21% cliente JUAN PÉREZ
```
→ Genera: 701 Devoluciones 300 + IVA 63 | Clientes 363

---

## 🛠️ Cómo Funciona Internamente

### 1. **Parser Inteligente**
- Extrae números y tasas de impuesto
- Identifica tipo de operación por palabras clave
- Calcula base/IVA/total automáticamente
- Estima confianza de la interpretación (0-100%)

### 2. **Generador de Asientos**
- Asigna cuentas según el tipo de operación
- Balancea débito y crédito
- Ajusta por redondeo si es necesario
- Genera ID único con timestamp

### 3. **Validación**
- Verifica balance contable
- Valida códigos PGC
- Requiere NIF si hay IVA
- Marca advertencias y errores

### 4. **Auditoría**
- Registra creación, usuario, timestamp
- Guarda todas las validaciones
- Historial completo del asiento

---

## 📚 Archivo de Datos

Los asientos se guardan en memoria del navegador. Para exportar:
- Abre la consola del navegador (F12)
- Ejecuta: `console.log(ledger)` para ver todos los asientos
- Usa JSON.stringify para exportar

---

## 🎓 Referencia Rápida de Contabilidad

**Principio Fundamental**: Cada asiento debe tener débito = crédito

**Plan General Contable (PGC)**:
- Cuentas 1xx-4xx: Balance
- Cuentas 5xx: Financiación
- Cuentas 6xx: Gastos
- Cuentas 7xx: Ingresos

**IVA Soportado** (472): Impuesto pagado en compras  
**IVA Repercutido** (477): Impuesto cobrado en ventas

---

## 📞 Soporte

Esta aplicación es una versión local sin conexión a servidores. Para revisar los asientos:
1. Verifica el Libro Diario en tiempo real
2. Revisa las advertencias en los mensajes de Copilot
3. El estado "Balanceado" confirma que todo está correcto

---

**Desarrollado con ❤️ como aplicación de Copilot Financiero**  
*Última actualización: 2026*
