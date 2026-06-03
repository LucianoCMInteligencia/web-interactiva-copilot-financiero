# 📊 Reportes Financieros en PDF

**Copilot Financiero 2.0** ahora genera reportes financieros profesionales en PDF imprimibles.

---

## 📋 Reportes Disponibles

### 1. **📑 Balance General**
Muestra la posición financiera de la empresa en un momento específico.

**Estructura:**
```
ACTIVO
  Clientes
  Deudores
  Bancos
  Caja
  ─────────
  TOTAL ACTIVO

PASIVO
  Proveedores
  Acreedores
  ─────────
  TOTAL PASIVO

PATRIMONIO
  Capital Social
  Ganancias Retenidas
  Resultado del Ejercicio
  ─────────
  TOTAL PATRIMONIO

TOTAL PASIVO + PATRIMONIO
```

**Ecuación:** Activo = Pasivo + Patrimonio

---

### 2. **📈 Estado de Ganancias y Pérdidas (P&G)**
Muestra los resultados financieros en un período.

**Estructura:**
```
INGRESOS
  Ventas
  Ingresos por Servicios
  Ingresos por Alquileres
  Ingresos Financieros
  ─────────
  TOTAL INGRESOS

GASTOS
  Compras
  Servicios Exteriores
  Reparaciones y Conservación
  Gastos Varios
  Impuestos
  ─────────
  TOTAL GASTOS

RESULTADO DEL EJERCICIO (Ingresos - Gastos)
```

---

### 3. **✓ Balance de Comprobación**
Verifica la ecuación contable fundamental.

**Estructura:**
```
Código  Cuenta              Débito      Crédito
────────────────────────────────────────────────
600     Compras            1,200.00
430     Clientes                      1,200.00
        ...
────────────────────────────────────────────────
TOTALES                    X.XX        X.XX

✓ Balance de Comprobación CORRECTO
```

**Validación:** Total Débito = Total Crédito

---

### 4. **🏭 Estado de Costos de Producción y Venta**
Detalla los costos asociados a las ventas.

**Estructura:**
```
A. COMPRAS DE MERCADERÍAS
   Compras                      5,000.00
   (+) Gastos de Compra           500.00
   ─────────────────────────
   Costo de Compra              5,500.00
   (-) Devoluciones de Compra    (200.00)
   ─────────────────────────
   Costo de Mercaderías         5,300.00

B. VENTAS NETAS
   Ventas Brutas               10,000.00
   (-) Devoluciones de Venta     (500.00)
   ─────────────────────────
   Ventas Netas                 9,500.00

RESULTADO
   Ganancia Bruta              4,200.00
```

---

## 🖨️ Cómo Generar Reportes

1. **Registra asientos contables** describiendo las operaciones en el chat
2. **Verifica el Libro Diario** para asegurar que todo esté correcto
3. **Haz clic en el botón del reporte** que deseas generar:
   - 📑 Balance General
   - 📈 P&G (Estado de Resultados)
   - ✓ Balance Comprobación
   - 🏭 Costos Venta
4. **El PDF se descargará** automáticamente
5. **Abre e imprime** el documento

---

## 📥 Descarga Automática

Los reportes se descargan automáticamente con los siguientes nombres:

| Reporte | Nombre Archivo |
|---------|---|
| Balance General | `Balance_General.pdf` |
| P&G | `Estado_Resultados.pdf` |
| Balance Comprobación | `Balance_Comprobacion.pdf` |
| Costos Venta | `Estado_Costos_Venta.pdf` |

---

## 🎯 Requisitos para Generar Reportes

✓ Debe haber al menos **1 asiento registrado**  
✓ Los asientos deben estar **balanceados**  
✓ Las **cuentas** deben tener códigos PGC válidos  

Si no hay asientos, verás una advertencia:
```
⚠ No hay asientos registrados. Genera asientos primero.
```

---

## 📋 Ejemplo de Flujo Completo

### Paso 1: Registrar Operaciones
```
Chat: Compra mercaderías 5000 IVA 21% proveedor ACME
Chat: Venta servicios 10000 IVA 21% cliente XYZ
Chat: Pago 2500 proveedor ACME
Chat: Cobro cliente 5000
```

### Paso 2: Verificar Libro Diario
- Verifica que los 4 asientos aparezcan correctamente
- Estado debe mostrar "✓ Balanceado"

### Paso 3: Generar Reportes
- Haz clic en "📑 Balance General" → descarga PDF
- Haz clic en "📈 P&G" → descarga PDF
- Haz clic en "✓ Balance Comprobación" → descarga PDF
- Haz clic en "🏭 Costos Venta" → descarga PDF

### Paso 4: Revisar PDFs
- Abre cada PDF en tu navegador
- Verifica los números
- Imprime si es necesario

---

## 🖨️ Recomendaciones para Impresión

### Configuración Recomendada:
1. **Orientación:** Vertical (Portrait)
2. **Tamaño:** A4
3. **Márgenes:** Normal
4. **Escala:** 100%
5. **Papel:** Blanco
6. **Tipo:** Color (para mejor presentación)

### Desde el Navegador:
```
Archivo → Imprimir (Ctrl+P)
  Destino: Impresora o PDF
  Márgenes: Normal
  Opciones: Incluir encabezados/pie
  Escala: 100%
```

---

## 💾 Conservación de Datos

Los reportes se generan desde los datos en **memoria del navegador**. Para conservar tus reportes:

1. **Descarga los PDFs** cada vez que los generes
2. **Guarda los archivos** en tu computadora
3. **Exporta el libro diario** (ver consola del navegador)

---

## 🔍 Validación de Reportes

Todos los reportes incluyen validaciones:

✓ **Balance General:** Activo = Pasivo + Patrimonio  
✓ **Balance de Comprobación:** Total Débito = Total Crédito  
✓ **Estado de Resultados:** Ingresos - Gastos  
✓ **Costos de Venta:** Ventas - Costo de Mercaderías  

Si hay discrepancias, los reportes lo indicarán claramente.

---

## 🎓 Referencia de Cuentas en Reportes

### Activo
- 571 - Caja
- 572 - Bancos
- 430 - Clientes
- 440 - Deudores
- 460 - Anticipos

### Pasivo
- 400 - Proveedores
- 410 - Acreedores
- 210 - Deuda LP

### Patrimonio
- 100 - Capital Social
- 121 - Ganancias Retenidas

### Ingresos
- 700 - Ventas
- 710 - Ingresos Servicios
- 720 - Alquileres
- 760 - Ingresos Financieros
- 769 - Otros Ingresos

### Gastos
- 600 - Compras
- 601 - Dev. Compras
- 610 - Servicios
- 620 - Reparaciones
- 629 - Gastos Varios
- 640 - Impuestos

---

**Desenvolvido con ❤️ en Copilot Financiero 2.0**
