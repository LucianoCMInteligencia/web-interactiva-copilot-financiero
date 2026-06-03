# 💾 GUÍA DE BASE DE DATOS - Copilot Financiero 2.0

## Sistema de Persistencia Local

Tu aplicación ahora tiene un **sistema completo de persistencia** que guarda automáticamente todos tus registros contables.

---

## 🗄️ ¿Cómo Funciona la Base de Datos?

### **Tecnología Utilizada**

1. **IndexedDB** - Base de datos local de alto rendimiento
   - Capacidad: Hasta 50 MB+ (según navegador)
   - Sin servidor requerido
   - Acceso rápido a los datos

2. **localStorage** - Respaldo automático
   - Capacidad: 5-10 MB
   - Se usa si IndexedDB no está disponible
   - Garantiza persistencia en todos los navegadores

### **Características**

✅ **Guardado Automático**
- Cada vez que creas un asiento, se guarda automáticamente
- No pierdes datos si cierras el navegador

✅ **Carga Automática**
- Al abrir la aplicación, carga todos los asientos guardados
- Continúas exactamente donde dejaste

✅ **Múltiples Formatos de Exportación**
- Exporta a JSON para respaldo
- Importa JSON para restaurar datos
- Compatible con Excel y otras herramientas

✅ **Estadísticas**
- Ve cuántos asientos tienes guardados
- Cuándo fue la última sincronización
- Cuántos backups has creado

---

## 💾 Gestión de Base de Datos

### **Botones Disponibles**

En la sección **💾 Gestión de Base de Datos** tienes 4 botones:

#### **1️⃣ ⬇️ Exportar JSON**

```
Función: Descarga todos tus asientos en formato JSON

Cuándo usar:
• Crear respaldo de seguridad
• Compartir datos con otros
• Importar a Excel o herramientas de análisis
• Verificación y auditoría

Resultado:
• Archivo descargado: Contabilidad_Export_2026-06-03.json
• Contiene: Todos los asientos, totales, fecha de exportación
```

**Ejemplo de archivo exportado:**
```json
{
  "version": "2.0",
  "exportDate": "2026-06-03T10:30:00.000Z",
  "totalEntries": 45,
  "totalDebit": 125000.50,
  "totalCredit": 125000.50,
  "ledger": [
    {
      "date": "2026-01-03",
      "description": "Compra mercaderías",
      "id": "uuid-aqui",
      "debit": [{"code": "600", "amount": 1000}],
      "credit": [{"code": "400", "amount": 1000}],
      "balanced": true
    },
    ...
  ]
}
```

---

#### **2️⃣ ⬆️ Importar JSON**

```
Función: Carga asientos desde un archivo JSON anterior

Cuándo usar:
• Restaurar respaldo
• Continuar en otra computadora
• Cargar ejercicio de plantilla

Pasos:
1. Haz clic en "Importar JSON"
2. Selecciona archivo .json
3. Se carga automáticamente
4. Aparece confirmación en chat
```

**Advertencia:**
```
⚠️ La importación REEMPLAZA todos los datos actuales
• Si tienes asientos sin guardar, se pierden
• Primero exporta tus datos actuales como respaldo
• Luego importa los nuevos datos
```

---

#### **3️⃣ 📊 Estadísticas**

```
Función: Muestra información sobre tu base de datos

Información mostrada:
• Asientos registrados: 45
• Último guardado: 2026-06-03T10:30:15.000Z
• Backups creados: 3
• Almacenamiento usado: 2.5 KB
```

---

#### **4️⃣ 🗑️ Limpiar BD**

```
Función: Borra TODOS los asientos (IRREVERSIBLE)

⚠️ ADVERTENCIA:
• Esta acción NO se puede deshacer
• Todos los registros se borran permanentemente
• Se pedirá confirmación antes de ejecutar

Cuándo usar:
• Empezar nuevo ejercicio contable
• Limpiar datos de prueba
• Resetear la aplicación
```

---

## 📊 Ciclo de Vida de los Datos

### **1. Entrada de Datos**

```
Usuario escribe operación
    ↓
App valida y genera asientos
    ↓
Asientos se muestran en tabla
    ↓
Base de datos guarda automáticamente ✓
```

### **2. Almacenamiento**

```
IndexedDB (Principal)
    ↓
localStorage (Respaldo)
    ↓
Archivo JSON (Manual)
```

### **3. Recuperación**

```
Al abrir la app:
    ↓
Lee IndexedDB / localStorage
    ↓
Carga todos los asientos
    ↓
Actualiza tabla y reportes
```

---

## 🔒 Seguridad y Respaldos

### **Recomendaciones**

1. **Exporta regularmente**
   ```
   Cada 2 semanas: Exporta tus datos a JSON
   Guarda en carpeta segura o nube
   ```

2. **Usa múltiples respaldos**
   ```
   Respaldo local: En tu computadora
   Respaldo nube: Google Drive, OneDrive, Dropbox
   Respaldo impreso: Balance General PDF
   ```

3. **Versiona tus exportaciones**
   ```
   Contabilidad_Export_2026-01-31.json (mes 1)
   Contabilidad_Export_2026-02-28.json (mes 2)
   Contabilidad_Export_2026-03-31.json (cierre Q1)
   ```

4. **Verifica importaciones**
   ```
   Antes de importar:
   • Exporta datos actuales como respaldo
   • Verifica que el JSON sea válido
   • Comprueba que tenga el formato correcto
   ```

---

## 💡 Casos de Uso

### **Caso 1: Cambio de Computadora**

```
Computadora 1 (Antigua):
1. Exporta: ⬇️ Exportar JSON
2. Descarga: Contabilidad_Export_2026-06-03.json
3. Guarda en correo o nube

Computadora 2 (Nueva):
1. Abre aplicación en navegador
2. Clic en: ⬆️ Importar JSON
3. Selecciona archivo descargado
4. ✅ Todos los datos están aquí
```

### **Caso 2: Auditoría y Validación**

```
1. Exporta: ⬇️ Exportar JSON
2. Abre archivo en editor de texto
3. Verifica cada asiento
4. Calcula totales manualmente
5. Compara con aplicación
```

### **Caso 3: Análisis en Excel**

```
1. Exporta: ⬇️ Exportar JSON
2. Abre Online Convert (onlineconvert.com)
3. Convierte JSON → CSV
4. Abre en Excel
5. Crea gráficos y análisis
```

### **Caso 4: Plantilla de Ejercicio**

```
1. Carga Ejercicio_Completo_2026.json
2. ⬆️ Importar JSON
3. ✅ Tienes 120 operaciones precargadas
4. Practica generando reportes
```

---

## ⚡ Rendimiento

### **Límites de Almacenamiento**

| Navegador | IndexedDB | localStorage |
|-----------|-----------|--------------|
| Chrome | 50+ MB | 10 MB |
| Firefox | 50+ MB | 10 MB |
| Safari | 50+ MB | 5 MB |
| Edge | 50+ MB | 10 MB |

### **¿Cuántos Asientos Puedo Guardar?**

```
Ejercicio anual típico:
• 10 asientos/mes × 12 meses = 120 operaciones
• ≈ 30,000-50,000 líneas contables
• Tamaño: < 5 MB
• Almacenamiento: ✅ Ampliamente suficiente
```

---

## 🔧 Solución de Problemas

### **P: Los datos no se guardan**

```
Solución:
1. Verifica que el navegador permita IndexedDB/localStorage
2. Abre DevTools (F12)
3. Aplicación → IndexedDB → CopilotFinancieroDB
4. Debe tener objeto store "ledger"
```

### **P: No puedo importar archivo JSON**

```
Verificación:
1. El archivo es realmente .json (no .txt)
2. Fue exportado desde Copilot Financiero
3. No fue modificado manualmente
4. El navegador permite operaciones de archivo

Solución:
• Re-exporta desde otra instancia
• Verifica que el JSON sea válido en jsonlint.com
• Intenta con navegador diferente
```

### **P: La aplicación es lenta con muchos asientos**

```
Causa: > 1000 asientos en memoria

Solución:
1. Exporta datos antiguos → Exportar JSON
2. Limpiar BD → 🗑️ Limpiar BD
3. Importa solo datos recientes
4. Mantén active work separado
```

### **P: Quiero exportar a CSV/Excel**

```
Método 1 (Recomendado):
1. Exporta → JSON
2. Usa onlineconvert.com: JSON → CSV
3. Abre en Excel

Método 2:
1. Generá reportes en PDF
2. Copia datos de tabla
3. Pega en Excel
4. Edita formato
```

---

## 📋 Checklist de Mantenimiento

```
Semanal:
☐ Revisar asientos ingresados
☐ Verificar balance correcto
☐ Comprobar que se guardan

Mensual:
☐ Exportar datos → JSON
☐ Guardar respaldo en 2 lugares
☐ Generar reportes PDF
☐ Verificar estadísticas BD

Trimestral:
☐ Crear backup trimestral
☐ Limpiar datos de prueba
☐ Verificar integridad de reportes
☐ Documentar cierre trimestral

Anual:
☐ Exportar año completo
☐ Generar Balance General Final
☐ Crear informe de auditoría
☐ Archivar en carpeta histórica
```

---

## 🚀 Mejores Prácticas

### **Código Limpio**

```
✅ Ingresa descripciones claras
✅ Usa convenciones de nombres consistentes
✅ Valida antes de exportar
❌ No dejes asientos desbalanceados
❌ No modifiques JSON manualmente
```

### **Seguridad**

```
✅ Exporta regularmente
✅ Usa múltiples respaldos
✅ Guarda en nube
✅ Verifica importaciones
❌ No borres datos sin respaldo
❌ No confíes solo en BD local
```

### **Auditoría**

```
✅ Mantén historial de cambios
✅ Documenta modificaciones
✅ Crea checkpoint cada mes
✅ Valida totales periódicamente
```

---

## 📞 Preguntas Frecuentes

**P: ¿Los datos se sincroniza en otro navegador?**
R: No. La BD es local por navegador. Exporta/importa para compartir.

**P: ¿Qué pasa si borro cookies?**
R: Los datos se pierden. Usa IndexedDB (no se borra con cookies).

**P: ¿Puedo editar el JSON exportado?**
R: No recomendado. El formato debe ser exacto. Usa importador.

**P: ¿Cuánto espacio usa la BD?**
R: Típicamente < 100 KB para ejercicio anual.

**P: ¿Se pierde si actualizo la página?**
R: No. Los datos persisten en BD local.

---

**Documentación de Base de Datos - Copilot Financiero 2.0**
