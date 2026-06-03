# 🚀 Guía Rápida de Inicio - Copilot Financiero 2.0

**Sistema de Contabilidad Inteligente con Generación de Reportes en PDF**

---

## ⚡ Inicio en 5 Minutos

### 1. Abre la aplicación
- Abre `index.html` en tu navegador
- Verás el panel de chat a la izquierda y el libro diario a la derecha

### 2. Registra tu primer asiento
En el campo de texto, escribe:
```
Compra mercaderías 1000 IVA 21% proveedor ACME
```
Presiona **Enter** o haz clic en **Enviar**

### 3. Verifica el resultado
- El asiento aparecerá en la tabla del **Libro Diario**
- Estado mostrará "✓ Balanceado"
- Verás un mensaje de confirmación

### 4. Agrega más operaciones
```
Venta servicios 2000 IVA 21% cliente XYZ
Pago 500 proveedor ACME
Cobro cliente 1000
```

### 5. Genera un reporte
- Haz clic en cualquier botón de reporte:
  - 📑 Balance General
  - 📈 P&G
  - ✓ Balance Comprobación
  - 🏭 Costos Venta
- El PDF se descargará automáticamente

---

## 📋 Ejemplo Práctico Completo

### Escenario: Empresa de Servicios

**Día 1: Inicio con Capital**
```
Capital inicial 10000 en banco
```
→ Débito: Bancos 10.000 | Crédito: Capital 10.000

**Día 2: Primera Compra**
```
Compra mercaderías 2000 IVA 21% proveedor DISTRIBUIDORA XYZ nif B12345678
```
→ Débito: Compras 2.000 + IVA 420 | Crédito: Proveedores 2.420

**Día 3: Primera Venta**
```
Venta servicios 5000 IVA 21% cliente ACME CORP
```
→ Débito: Clientes 6.050 | Crédito: Ventas 5.000 + IVA 1.050

**Día 4: Pago a Proveedor**
```
Pago 2420 proveedor DISTRIBUIDORA XYZ
```
→ Débito: Proveedores 2.420 | Crédito: Bancos 2.420

**Día 5: Cobro de Cliente**
```
Cobro cliente ACME CORP 3000
```
→ Débito: Bancos 3.000 | Crédito: Clientes 3.000

**Día 6: Gastos**
```
Gasto teléfono 100 IVA 21%
Gasto alquiler oficina 500
```

### Ahora Genera Reportes:

1. **Balance General**
   - Muestra: Bancos, Clientes, Proveedores
   - Patrimonio: Capital + Ganancia

2. **Estado de Resultados**
   - Ingresos: Ventas 5.000
   - Gastos: Compras 2.000 + Teléfono 100 + Alquiler 500
   - Resultado: Ganancia = 2.400

3. **Balance de Comprobación**
   - Valida que todo está balanceado
   - Muestra total débitos = total créditos

4. **Costos de Venta**
   - Costo de mercaderías vendidas
   - Ganancia bruta

---

## 🎯 Tipos de Operaciones Soportadas

### Compra
```
Compra mercaderías 1200 IVA 21% proveedor ACME nif A12345678
Compra insumos 500 sin IVA proveedor DISTRIBUIDOR
```

### Venta
```
Venta servicios 5000 IVA 21% cliente XYZ
Venta productos 3000 cliente JUAN PÉREZ
```

### Pago
```
Pago factura 2000 proveedor ACME
Pago cheque 1500 proveedor DISTRIBUIDORA
```

### Cobro
```
Cobro cliente XYZ 2500
Cobro 1000 cliente JUAN PÉREZ
```

### Gastos
```
Gasto teléfono 50 IVA 21%
Gasto reparaciones 150 IVA 21% proveedor MANTENIMIENTO
Gasto impuestos 200
```

### Devoluciones
```
Devolucion compra 300 IVA 21% proveedor ACME
Devolucion cliente 500 cliente XYZ
```

---

## ✓ Cosas Importantes

### Validaciones Automáticas
- ✓ Todos los asientos deben estar **balanceados**
- ✓ Operaciones con IVA requieren **NIF del tercero**
- ✓ Código de **confianza** indica si la IA está segura
- ✓ Los reportes validan **ecuaciones contables**

### Formato de Entrada
- **Montos**: Puedes usar "1200" o "1.200" o "1,200"
- **IVA**: "IVA 21%" o "IVA 10%" o sin especificar (usa 21% por defecto)
- **Terceros**: "proveedor NOMBRE" o "cliente NOMBRE"
- **NIF**: "nif A12345678"

### Cuando Hay Error
Si ves una advertencia:
```
⚠ Operación con IVA sin NIF del tercero registrado
```
Agrega: `nif A12345678`

---

## 📊 Estructura de Reportes

### Balance General
```
ACTIVO
  Bancos                      10.000
  Clientes                     3.050
  TOTAL ACTIVO               13.050

PASIVO
  Proveedores                     0
  TOTAL PASIVO                    0

PATRIMONIO
  Capital                    10.000
  Resultado del Ejercicio     3.050
  TOTAL PATRIMONIO           13.050

✓ BALANCEADO: Activo = Pasivo + Patrimonio
```

### Estado de Resultados (P&G)
```
INGRESOS
  Ventas                       5.000
  TOTAL INGRESOS              5.000

GASTOS
  Compras                      2.000
  Teléfono                       100
  Alquiler                       500
  TOTAL GASTOS                2.600

RESULTADO                    +2.400 ✓ GANANCIA
```

### Balance de Comprobación
```
Código  Cuenta              Débito      Crédito
570     Bancos             10.000
600     Compras             2.000
629     Gastos Varios         600
700     Ventas                           5.000
400     Proveedores                          0
430     Clientes             3.050
────────────────────────────────────────────────
TOTALES                    15.650       15.650

✓ Balance de Comprobación CORRECTO
```

### Costos de Venta
```
COMPRAS                      2.000
(+) Gastos de Compra           200
─────────────────────────────────
Costo de Compra             2.200
(-) Devoluciones              (0)
─────────────────────────────────
Costo Mercaderías           2.200

VENTAS                       5.000
(-) Devoluciones              (0)
─────────────────────────────────
Ventas Netas                5.000

GANANCIA BRUTA              2.800
```

---

## 🖨️ Imprimir Reportes

1. Genera el PDF haciendo clic en el botón del reporte
2. Se descargará automáticamente
3. Abre el PDF en tu navegador
4. Presiona `Ctrl+P` para imprimir
5. Configuración recomendada:
   - Tamaño: A4
   - Márgenes: Normal
   - Escala: 100%

---

## 💡 Consejos

1. **Sé descriptivo**: Cuanta más información des, mejor interpreta la IA
   - ❌ "Compra 1000"
   - ✅ "Compra mercaderías 1000 IVA 21% proveedor ACME nif A12345678"

2. **Verifica el Libro Diario**: Antes de generar reportes, asegúrate de que los asientos sean correctos

3. **Estado Balanceado**: Todos los asientos deben mostrar balance correcto antes de reportes

4. **Usa el formato consistente**: Esto ayuda a la IA a entender mejor

5. **Exporta regularmente**: Guarda los PDFs generados en tu computadora

---

## 🔍 Solucionar Problemas

### Asiento no se registra
- **Verifica**: Que escribiste una cantidad (número)
- **Solución**: Agrega "1000" o "1.200"

### Estado desbalanceado
- **Verifica**: Que el débito = crédito
- **Solución**: La IA lo ajusta automáticamente con cuenta 769

### Advertencia de NIF
- **Verifica**: Que operación tiene IVA
- **Solución**: Agrega "nif A12345678"

### PDF no descarga
- **Verifica**: Que hay asientos registrados
- **Verifica**: Que el navegador permite descargas
- **Solución**: Intenta con otro navegador

---

## 📞 Referencia Rápida

| Acción | Cómo |
|--------|------|
| Registrar asiento | Escribe en el chat y presiona Enter |
| Ver libro diario | Mira la tabla a la derecha |
| Generar Balance | Haz clic en "📑 Balance General" |
| Generar P&G | Haz clic en "📈 P&G" |
| Generar Balance Comprobación | Haz clic en "✓ Balance Comprobación" |
| Generar Costos | Haz clic en "🏭 Costos Venta" |
| Imprimir | Abre PDF y presiona Ctrl+P |

---

**¡Listo! Ahora puedes empezar a usar Copilot Financiero 2.0**

Para más detalles, consulta:
- `README.md` - Guía completa de operaciones
- `REPORTES.md` - Documentación de reportes
