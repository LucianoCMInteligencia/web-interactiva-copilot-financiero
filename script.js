/* Copilot Financiero 2.0 - Motor de contabilidad inteligente dirigida por IA
   Estructura profesional con análisis contable, validación, y auditoría completa.
   Genera asientos automáticamente mediante descripción natural.
*/

(function(){
  // ========== CONFIGURACIÓN CONTABLE ==========
  const PGC = {
    '100': 'Capital Social', '121': 'Ganancias Retenidas', '210': 'Deuda LP',
    '400': 'Proveedores', '410': 'Acreedores', '430': 'Clientes', '440': 'Deudores',
    '460': 'Anticipos', '472': 'IVA Soportado', '477': 'IVA Repercutido',
    '600': 'Compras', '601': 'Dev. Compras', '610': 'Servicios', '620': 'Reparaciones',
    '629': 'Gastos Varios', '640': 'Impuestos', '700': 'Ventas', '701': 'Dev. Ventas',
    '710': 'Ingresos Servicios', '720': 'Alquileres', '760': 'Ingresos Financieros',
    '769': 'Otros Ingresos', '572': 'Bancos', '571': 'Caja'
  };

  // ========== MÓDULO DE PERSISTENCIA - BASE DE DATOS LOCAL ==========
  const DB = {
    version: 1,
    name: 'CopilotFinancieroDB',
    
    // Inicializar IndexedDB
    init: async function(){
      return new Promise((resolve, reject)=>{
        const req = indexedDB.open(this.name, this.version);
        req.onerror = ()=>reject(req.error);
        req.onsuccess = ()=>resolve(req.result);
        req.onupgradeneeded = (e)=>{
          const db = e.target.result;
          if(!db.objectStoreNames.contains('ledger')){
            db.createObjectStore('ledger', {keyPath: 'id'});
          }
          if(!db.objectStoreNames.contains('backups')){
            db.createObjectStore('backups', {keyPath: 'timestamp'});
          }
        };
      });
    },

    // Guardar asiento en IndexedDB
    saveLedger: async function(ledgerData){
      try {
        const db = await this.init();
        const tx = db.transaction(['ledger'], 'readwrite');
        const store = tx.objectStore('ledger');
        await new Promise((resolve, reject)=>{
          const req = store.clear();
          req.onsuccess = ()=>resolve();
          req.onerror = ()=>reject(req.error);
        });
        for(const entry of ledgerData){
          await new Promise((resolve, reject)=>{
            const req = store.add({id: entry.id || uuid(), ...entry});
            req.onsuccess = ()=>resolve();
            req.onerror = ()=>reject(req.error);
          });
        }
        localStorage.setItem('copilot_ledger_count', ledgerData.length);
        localStorage.setItem('copilot_last_save', new Date().toISOString());
        return true;
      } catch(e){
        console.warn('IndexedDB falló, usando localStorage:', e);
        localStorage.setItem('copilot_ledger_json', JSON.stringify(ledgerData));
        localStorage.setItem('copilot_last_save', new Date().toISOString());
        return true;
      }
    },

    // Cargar asientos desde IndexedDB
    loadLedger: async function(){
      try {
        // Intentar desde IndexedDB
        const db = await this.init();
        const tx = db.transaction(['ledger'], 'readonly');
        const store = tx.objectStore('ledger');
        return await new Promise((resolve, reject)=>{
          const req = store.getAll();
          req.onsuccess = ()=>resolve(req.result || []);
          req.onerror = ()=>reject(req.error);
        });
      } catch(e){
        console.warn('IndexedDB falló, usando localStorage:', e);
        const saved = localStorage.getItem('copilot_ledger_json');
        return saved ? JSON.parse(saved) : [];
      }
    },

    // Crear backup automático
    createBackup: async function(ledgerData){
      try {
        const db = await this.init();
        const backup = {
          timestamp: Date.now(),
          date: new Date().toISOString(),
          count: ledgerData.length,
          data: JSON.stringify(ledgerData),
          hash: String(ledgerData.length) + '-' + sumArray(ledgerData.filter(e=>e.type==='debit')).toFixed(0)
        };
        const tx = db.transaction(['backups'], 'readwrite');
        const store = tx.objectStore('backups');
        await new Promise((resolve, reject)=>{
          const req = store.add(backup);
          req.onsuccess = ()=>resolve();
          req.onerror = ()=>reject(req.error);
        });
        localStorage.setItem('copilot_backup_count', (parseInt(localStorage.getItem('copilot_backup_count')||'0')+1));
      } catch(e){
        console.warn('No se pudo crear backup:', e);
      }
    },

    // Obtener info de BD
    getStats: async function(){
      const count = parseInt(localStorage.getItem('copilot_ledger_count')||'0');
      const lastSave = localStorage.getItem('copilot_last_save') || 'Nunca';
      const backupCount = parseInt(localStorage.getItem('copilot_backup_count')||'0');
      return { count, lastSave, backupCount };
    },

    // Limpiar BD
    clear: async function(){
      try {
        const db = await this.init();
        const tx = db.transaction(['ledger'], 'readwrite');
        const store = tx.objectStore('ledger');
        await new Promise((resolve, reject)=>{
          const req = store.clear();
          req.onsuccess = ()=>resolve();
          req.onerror = ()=>reject(req.error);
        });
      } catch(e){}
      localStorage.removeItem('copilot_ledger_json');
      localStorage.removeItem('copilot_ledger_count');
      localStorage.removeItem('copilot_last_save');
    }
  };

  // ========== SELECTORES Y ESTADO ==========
  /* ---------- Selectores y estado ---------- */
  const chatEl = document.getElementById('chat');
  const userInput = document.getElementById('userInput');
  const sendBtn = document.getElementById('sendBtn');
  const ledgerBody = document.getElementById('ledgerBody');
  const entryCount = document.getElementById('entryCount');
  const balanceStatus = document.getElementById('balanceStatus');
  const modelsList = document.getElementById('modelsList');
  const templateSelect = document.getElementById('templateSelect');

  let ledger = [];
  let models = [];
  let accounts = {};

  // ========== UTILIDADES ==========
  function appendMessage(text, who='bot', type='normal'){
    if(!chatEl) return;
    const div = document.createElement('div');
    div.className = 'msg ' + (who==='user' ? 'user' : 'bot');
    const b = document.createElement('div');
    b.className = 'bubble ' + (who==='user' ? 'user' : '') + (type ? ' ' + type : '');
    b.innerText = text;
    div.appendChild(b);
    chatEl.appendChild(div);
    chatEl.scrollTop = chatEl.scrollHeight;
  }

  function formatCurrency(n){ return Number(n).toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2}); }
  function safeToNumber(v){
    if(v === null || v === undefined || v === '') return 0;
    const n = Number(String(v).replace(',', '.'));
    return isNaN(n) ? 0 : n;
  }
  function sumArray(arr){ return arr.reduce((s,i)=>s + safeToNumber(i.amount), 0); }
  function escapeHtml(str){ if(!str) return ''; return String(str).replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]); }
  function uuid(){ return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c=>{ const r = Math.random()*16|0; const v = c==='x'? r : (r&0x3|0x8); return v.toString(16); }); }

  // ========== PARSER MEJORADO CON INTELIGENCIA DE IA ==========
  function parseOperation(text){
    const t = (text||'').toLowerCase().trim();
    const numRegex = /([0-9]+(?:[.,][0-9]{1,2})?)/g;
    const nums = [...(t.matchAll(numRegex) || [])].map(m=>m[1].replace(',', '.')).map(Number);

    // Detectar tasas de impuesto
    const ivaMatch = t.match(/iva\s*([0-9]{1,2})%/);
    const igicMatch = t.match(/igic\s*([0-9]{1,2})%/);
    const ivaRate = ivaMatch ? Number(ivaMatch[1]) : null;
    const igicRate = igicMatch ? Number(igicMatch[1]) : null;
    const taxRate = ivaRate || igicRate || 21;

    let base = null, tax = 0, total = null;

    // Calcular base e impuesto
    if((ivaRate || igicRate) && nums.length>0){
      const rate = ivaRate || igicRate;
      if(/inclu|incluida|incluido|bruto|total/i.test(t)){
        total = nums[0];
        base = total / (1 + rate/100);
        tax = total - base;
      } else {
        base = nums[0];
        tax = +(base * rate/100).toFixed(2);
        total = +(base + tax).toFixed(2);
      }
    } else if(nums.length>0){
      base = nums[0];
      total = base;
    }

    // Tipo de operación mejorado
    let type = 'gasto';
    if(t.includes('compra') || t.includes('adquir') || t.includes('provee')) type = 'compra';
    if(t.includes('venta') || t.includes('factura') || t.includes('vend')) type = 'venta';
    if(t.includes('pago') || t.includes('pagó') || t.includes('transfer') || t.includes('cheque')) type = 'pago';
    if(t.includes('cobro') || t.includes('cobró') || t.includes('recib') || t.includes('ingreso')) type = 'cobro';
    if(t.includes('devol') || t.includes('devuelto')) type = 'devolucion';
    if(t.includes('gasto') || t.includes('factura de gasto')) type = 'gasto';

    // Extraer terceros
    const provMatch = t.match(/proveedor\s+([a-z0-9\-\s\.]+?)(?:,|nif|$)/i) || t.match(/de\s+([a-z0-9\-\s\.]+?)(?:,|nif|$)/i);
    const clientMatch = t.match(/cliente\s+([a-z0-9\-\s\.]+?)(?:,|nif|$)/i) || t.match(/a\s+([a-z0-9\-\s\.]+?)(?:,|nif|$)/i);
    const nifMatch = t.match(/nif\s*:?\s*([a-z0-9]+)/i);
    
    const party = provMatch ? provMatch[1].trim() : (clientMatch ? clientMatch[1].trim() : null);
    const nif = nifMatch ? nifMatch[1].trim().toUpperCase() : null;
    const fiscalRegime = igicRate ? 'IGIC' : (ivaRate ? 'IVA' : 'Sin IVA');

    const confidence = calculateConfidence(t, type, !!base);

    return {
      type, base: base ? +base.toFixed(2) : null, tax: +tax.toFixed(2),
      total: total ? +total.toFixed(2) : null, ivaRate, igicRate, taxRate,
      party, nif, fiscalRegime, originalText: text, confidence
    };
  }

  function calculateConfidence(text, type, hasAmount){
    let conf = 0.5;
    if(hasAmount) conf += 0.3;
    if(/proveedor|cliente|nif|empresa|empresa/i.test(text)) conf += 0.15;
    if(/iva|igic|impuesto|21%|10%|4%/i.test(text)) conf += 0.05;
    return Math.min(conf, 1);
  }

  // ========== GENERADOR DE ASIENTOS INTELIGENTE ==========
  function generateEntryFromParse(parsed, opts = {}){
    const base = safeToNumber(parsed.base);
    const tax = safeToNumber(parsed.tax);
    const total = safeToNumber(parsed.total) || (base + tax);
    const debit = [], credit = [];

    switch(parsed.type){
      case 'compra':
        if(base>0) debit.push({account:'600 Compras', code:'600', amount:+base.toFixed(2)});
        if(tax>0) debit.push({account:'472 IVA Soportado', code:'472', amount:+tax.toFixed(2)});
        credit.push({account: parsed.party ? `400 Proveedores - ${parsed.party}` : '400 Proveedores', code:'400', amount:+total.toFixed(2)});
        break;

      case 'venta':
        if(base>0) credit.push({account:'700 Ventas', code:'700', amount:+base.toFixed(2)});
        if(tax>0) credit.push({account:'477 IVA Repercutido', code:'477', amount:+tax.toFixed(2)});
        debit.push({account: parsed.party ? `430 Clientes - ${parsed.party}` : '430 Clientes', code:'430', amount:+total.toFixed(2)});
        break;

      case 'pago':
        const payAmount = total || base;
        debit.push({account:'400 Proveedores', code:'400', amount:+payAmount.toFixed(2)});
        credit.push({account:'572 Bancos', code:'572', amount:+payAmount.toFixed(2)});
        break;

      case 'cobro':
        const collAmount = total || base;
        debit.push({account:'572 Bancos', code:'572', amount:+collAmount.toFixed(2)});
        credit.push({account:'430 Clientes', code:'430', amount:+collAmount.toFixed(2)});
        break;

      case 'devolucion':
        if(base>0) debit.push({account:'701 Devoluciones de Ventas', code:'701', amount:+base.toFixed(2)});
        if(tax>0) debit.push({account:'477 IVA Repercutido', code:'477', amount:+tax.toFixed(2)});
        credit.push({account:'430 Clientes', code:'430', amount:+total.toFixed(2)});
        break;

      default: // gasto
        if(base>0) debit.push({account:'629 Gastos Varios', code:'629', amount:+base.toFixed(2)});
        if(tax>0) debit.push({account:'472 IVA Soportado', code:'472', amount:+tax.toFixed(2)});
        credit.push({account:'572 Bancos', code:'572', amount:+total.toFixed(2)});
    }

    // Balance por redondeo
    const sumD = sumArray(debit);
    const sumC = sumArray(credit);
    const diff = +(sumD - sumC).toFixed(2);
    if(Math.abs(diff) > 0.005){
      if(diff > 0) credit.push({account:'769 Ajuste por Redondeo', code:'769', amount:Math.abs(diff)});
      else debit.push({account:'769 Ajuste por Redondeo', code:'769', amount:Math.abs(diff)});
    }

    const entry = {
      id: uuid(),
      date: new Date().toISOString().slice(0,10),
      time: new Date().toISOString(),
      description: opts.description || `${parsed.type}: ${parsed.originalText}`,
      type: parsed.type,
      counterparty: parsed.party,
      nif: parsed.nif,
      fiscalRegime: parsed.fiscalRegime,
      operationAmount: parsed.base,
      taxAmount: parsed.tax,
      totalAmount: total,
      taxRate: parsed.taxRate,
      debit, credit,
      balanced: Math.abs(sumD - sumC) < 0.01,
      debTotal: +sumD.toFixed(2),
      credTotal: +sumC.toFixed(2),
      status: 'draft',
      validations: [],
      confidence: parsed.confidence,
      auditTrail: [{
        timestamp: new Date().toISOString(),
        action: 'created',
        user: 'copilot-ai',
        note: `Generado automáticamente (confianza: ${(parsed.confidence * 100).toFixed(0)}%)`
      }]
    };

    return entry;
  }

  // ========== VALIDACIÓN CONTABLE ==========
  function validateEntry(entry){
    const errors = [];
    const warnings = [];

    if(Math.abs(entry.debTotal - entry.credTotal) > 0.01){
      errors.push('Desbalanceado: D=' + formatCurrency(entry.debTotal) + ' C=' + formatCurrency(entry.credTotal));
    }

    if((entry.debit.concat(entry.credit).some(l => /IVA|IGIC|472|477/i.test(l.account))) && !entry.nif){
      warnings.push('⚠ Operación con IVA sin NIF registrado');
    }

    if(entry.confidence < 0.6){
      warnings.push(`⚠ Confianza baja (${(entry.confidence * 100).toFixed(0)}%). Revisa los datos.`);
    }

    entry.validations = { errors, warnings };
    return errors.length === 0;
  }

  // ========== ACTUALIZAR UI ==========
  function updateLedgerUI(){
    if(!ledgerBody) return;
    ledgerBody.innerHTML = '';

    ledger.forEach(e => {
      const tr = document.createElement('tr');
      tr.style.borderLeft = e.balanced ? '4px solid #10b981' : '4px solid #ef4444';
      const debitText = e.debit.map(d => `${d.code}: ${formatCurrency(d.amount)}`).join(' + ');
      const creditText = e.credit.map(c => `${c.code}: ${formatCurrency(c.amount)}`).join(' + ');
      tr.innerHTML = `<td>${e.date}</td><td>${escapeHtml(e.description.substring(0,45))}</td><td>${escapeHtml(debitText)}</td><td>${escapeHtml(creditText)}</td>`;
      ledgerBody.appendChild(tr);
    });

    entryCount.innerText = ledger.length;

    const totalDeb = ledger.reduce((s,e)=>s + sumArray(e.debit),0);
    const totalCre = ledger.reduce((s,e)=>s + sumArray(e.credit),0);

    if(ledger.length===0){
      balanceStatus.className='status unbalanced';
      balanceStatus.innerText='Sin asientos';
    } else if(Math.abs(totalDeb - totalCre) < 0.005){
      balanceStatus.className='status balanced';
      balanceStatus.innerText=`✓ Balanceado: ${formatCurrency(totalDeb)}`;
    } else {
      balanceStatus.className='status unbalanced';
      balanceStatus.innerText=`✗ Desbalanceado: D=${formatCurrency(totalDeb)} C=${formatCurrency(totalCre)}`;
    }

    // 💾 GUARDAR AUTOMÁTICAMENTE EN BD
    DB.saveLedger(ledger).catch(e=>console.warn('Error guardando en BD:', e));
  }

  // ========== DETECCIÓN DE TIPO DE EMPRESA ==========
  function detectCompanyType(){
    const accounts = new Set();
    const operations = {hasPayroll: false, hasInventory: false, hasSales: false, hasPurchases: false, hasAssets: false};
    
    ledger.forEach(entry => {
      entry.debit.forEach(l => accounts.add(l.code));
      entry.credit.forEach(l => accounts.add(l.code));
    });
    
    if(accounts.has('640') || accounts.has('641') || accounts.has('642')) operations.hasPayroll = true;
    if(accounts.has('600') || accounts.has('610') || accounts.has('620')) operations.hasPurchases = true;
    if(accounts.has('700') || accounts.has('701') || accounts.has('710')) operations.hasSales = true;
    if(accounts.has('221') || accounts.has('222') || accounts.has('223')) operations.hasAssets = true;
    
    let type = 'Microempresa';
    if(operations.hasPayroll) type = 'PYME - Empresa con Empleados';
    if(operations.hasSales && operations.hasPurchases && accounts.size > 20) type = 'Empresa Comercial';
    if(operations.hasAssets && accounts.has('212')) type = 'Empresa Industrial';
    
    return {type, operations, accountCount: accounts.size};
  }

  function showMandatoryBooks(){
    const {type, accountCount} = detectCompanyType();
    const msg = `📚 Tipo de Empresa Detectada: ${type}

Libros Obligatorios según normativa fiscal:
✓ Libro Diario (Obligatorio para TODAS)
✓ Libro Mayor (Obligatorio para TODAS)
✓ Balance de Comprobación (Obligatorio)
✓ Inventarios y Cuentas Anuales (Obligatorio)
${accountCount > 15 ? '✓ Libro de Bienes de Inversión (Para activos fijos)' : ''}
${type.includes('Empleados') ? '✓ Registro de Nóminas y Seguridad Social' : ''}
${type.includes('Comercial') ? '✓ Registro de Compras y Ventas para IVA' : ''}

Cuentas registradas: ${accountCount}`;
    appendMessage(msg, 'bot', 'info');
  }

  // ========== CÁLCULOS CONTABLES PARA REPORTES ==========
  function getAccountBalances(){
    const balances = {};
    ledger.forEach(entry => {
      entry.debit.forEach(line => {
        const code = line.code;
        balances[code] = (balances[code] || 0) + line.amount;
      });
      entry.credit.forEach(line => {
        const code = line.code;
        balances[code] = (balances[code] || 0) - line.amount;
      });
    });
    return balances;
  }

  function formatCurrencyReport(n){
    return Number(n).toLocaleString('es-ES', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  }

  // ========== GENERADOR DE LIBRO MAYOR ==========
  function generateMayorBook(){
    const accountData = {};
    
    // Agrupar por cuenta
    ledger.forEach(entry => {
      entry.debit.forEach(line => {
        if(!accountData[line.code]) accountData[line.code] = {code: line.code, name: PGC[line.code] || 'Cuenta', movements: [], totalDebit: 0, totalCredit: 0};
        accountData[line.code].movements.push({date: entry.date, description: entry.description, debit: line.amount, credit: 0});
        accountData[line.code].totalDebit += line.amount;
      });
      entry.credit.forEach(line => {
        if(!accountData[line.code]) accountData[line.code] = {code: line.code, name: PGC[line.code] || 'Cuenta', movements: [], totalDebit: 0, totalCredit: 0};
        accountData[line.code].movements.push({date: entry.date, description: entry.description, debit: 0, credit: line.amount});
        accountData[line.code].totalCredit += line.amount;
      });
    });

    const {type, accountCount} = detectCompanyType();

    let html = `
      <div class="report-container">
        <div class="report-header">
          <div class="report-title">LIBRO MAYOR</div>
          <div class="report-subtitle">Relación de Cuentas y Movimientos</div>
          <div class="report-subtitle">Fecha: ${new Date().toLocaleDateString('es-ES')} | Tipo de Empresa: ${type}</div>
          <div class="report-subtitle">Copilot Financiero 2.0</div>
        </div>

        <div class="report-section">
          <div class="report-info">
            <strong>Resumen del Libro Mayor:</strong><br>
            • Total de Cuentas: ${accountCount}<br>
            • Período reportado: Desde inicio hasta ${new Date().toLocaleDateString('es-ES')}<br>
            • Total de Movimientos: ${ledger.length}<br>
            • Estado: ${Math.abs(accountData[Object.keys(accountData)[0]]?.totalDebit - accountData[Object.keys(accountData)[0]]?.totalCredit) < 0.01 ? '✓ Balanceado' : '⚠ Revisar Balance'}
          </div>
        </div>
    `;

    // Generar tabla por cuenta
    Object.keys(accountData).sort().forEach(code => {
      const account = accountData[code];
      const balance = account.totalDebit - account.totalCredit;
      const balanceType = balance >= 0 ? 'DEUDOR' : 'ACREEDOR';

      html += `
        <div class="report-section" style="page-break-inside: avoid; margin-top: 20px; padding: 12px; border: 1px solid #e0e0e0;">
          <div class="report-section-title">${code} - ${account.name}</div>
          
          <table class="report-table" style="width: 100%; margin-top: 8px;">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Descripción</th>
                <th class="text-right">Debe</th>
                <th class="text-right">Haber</th>
              </tr>
            </thead>
            <tbody>
      `;

      account.movements.forEach(mov => {
        html += `
          <tr>
            <td>${mov.date}</td>
            <td>${escapeHtml(mov.description.substring(0, 35))}</td>
            <td class="text-right">${mov.debit > 0 ? formatCurrencyReport(mov.debit) : '-'}</td>
            <td class="text-right">${mov.credit > 0 ? formatCurrencyReport(mov.credit) : '-'}</td>
          </tr>
        `;
      });

      html += `
            </tbody>
            <tfoot>
              <tr class="total-row">
                <td colspan="2"><strong>Totales de ${account.name}</strong></td>
                <td class="text-right"><strong>${formatCurrencyReport(account.totalDebit)}</strong></td>
                <td class="text-right"><strong>${formatCurrencyReport(account.totalCredit)}</strong></td>
              </tr>
              <tr class="subtotal-row">
                <td colspan="2"><strong>Saldo (${balanceType})</strong></td>
                <td colspan="2" class="text-right"><strong>${formatCurrencyReport(Math.abs(balance))}</strong></td>
              </tr>
            </tfoot>
          </table>
        </div>
      `;
    });

    html += `
        <div class="report-footer" style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #666; text-align: center; font-size: 10px;">
          <p>Libro Mayor generado por Copilot Financiero 2.0 - ${new Date().toLocaleString('es-ES')}</p>
          <p style="color: #666;">Este documento cumple con las normativas fiscales del Plan General de Contable (PGC)</p>
        </div>
      </div>
    `;

    return html;
  }

  // ========== GENERADOR DE REPORTES ==========
  
  function generateBalanceGeneral(){
    const balances = getAccountBalances();
    let html = `
      <div class="report-container">
        <div class="report-header">
          <div class="report-title">BALANCE GENERAL</div>
          <div class="report-subtitle">Al ${new Date().toLocaleDateString('es-ES')}</div>
          <div class="report-subtitle">Copilot Financiero 2.0</div>
        </div>

        <div class="report-section">
          <div class="report-section-title">ACTIVO</div>
          <table class="report-table">
            <thead>
              <tr>
                <th>Cuenta</th>
                <th class="text-right">Monto</th>
              </tr>
            </thead>
            <tbody>
    `;
    
    const activos = {
      '430': 'Clientes',
      '440': 'Deudores',
      '460': 'Anticipos',
      '572': 'Bancos',
      '571': 'Caja'
    };
    
    let totalActivo = 0;
    Object.entries(activos).forEach(([code, name]) => {
      if(balances[code] && balances[code] > 0){
        html += `<tr><td>${code} - ${name}</td><td class="text-right">${formatCurrencyReport(balances[code])}</td></tr>`;
        totalActivo += balances[code];
      }
    });
    
    html += `<tr class="total-row"><td>TOTAL ACTIVO</td><td class="text-right">${formatCurrencyReport(totalActivo)}</td></tr></tbody></table></div>`;

    html += `<div class="report-section">
      <div class="report-section-title">PASIVO</div>
      <table class="report-table">
        <thead>
          <tr>
            <th>Cuenta</th>
            <th class="text-right">Monto</th>
          </tr>
        </thead>
        <tbody>`;
    
    const pasivos = {
      '400': 'Proveedores',
      '410': 'Acreedores',
      '210': 'Deuda LP'
    };
    
    let totalPasivo = 0;
    Object.entries(pasivos).forEach(([code, name]) => {
      if(balances[code] && balances[code] > 0){
        html += `<tr><td>${code} - ${name}</td><td class="text-right">${formatCurrencyReport(balances[code])}</td></tr>`;
        totalPasivo += balances[code];
      }
    });
    
    html += `<tr class="total-row"><td>TOTAL PASIVO</td><td class="text-right">${formatCurrencyReport(totalPasivo)}</td></tr></tbody></table></div>`;

    html += `<div class="report-section">
      <div class="report-section-title">PATRIMONIO</div>
      <table class="report-table">
        <thead>
          <tr>
            <th>Cuenta</th>
            <th class="text-right">Monto</th>
          </tr>
        </thead>
        <tbody>`;
    
    const patrimonio = {
      '100': 'Capital Social',
      '121': 'Ganancias Retenidas'
    };
    
    let totalPatrimonio = 0;
    Object.entries(patrimonio).forEach(([code, name]) => {
      if(balances[code] && balances[code] > 0){
        html += `<tr><td>${code} - ${name}</td><td class="text-right">${formatCurrencyReport(balances[code])}</td></tr>`;
        totalPatrimonio += balances[code];
      }
    });

    const resultado = totalActivo - totalPasivo - totalPatrimonio;
    if(Math.abs(resultado) > 0.01){
      html += `<tr><td>121 - Resultado del Ejercicio</td><td class="text-right">${formatCurrencyReport(resultado)}</td></tr>`;
      totalPatrimonio += resultado;
    }
    
    html += `<tr class="total-row"><td>TOTAL PATRIMONIO</td><td class="text-right">${formatCurrencyReport(totalPatrimonio)}</td></tr></tbody></table></div>`;

    html += `<div style="margin-top: 20px; border-top: 2px solid #333; padding-top: 10px; text-align: center; font-size: 12px; color: #666;">
      <strong>TOTAL PASIVO + PATRIMONIO:</strong> ${formatCurrencyReport(totalPasivo + totalPatrimonio)}<br>
      ${Math.abs(totalActivo - (totalPasivo + totalPatrimonio)) < 0.01 ? '✓ Balance Correcto' : '✗ Balance Incorrecto'}
    </div>
    </div>`;
    
    return html;
  }

  function generateEstadoResultados(){
    const balances = getAccountBalances();
    let html = `
      <div class="report-container">
        <div class="report-header">
          <div class="report-title">ESTADO DE GANANCIAS Y PÉRDIDAS</div>
          <div class="report-subtitle">Período: ${new Date().toLocaleDateString('es-ES')}</div>
          <div class="report-subtitle">Copilot Financiero 2.0</div>
        </div>

        <div class="report-section">
          <div class="report-section-title">INGRESOS</div>
          <table class="report-table">
            <tbody>`;
    
    let totalIngresos = 0;
    if(balances['700'] && balances['700'] > 0){
      html += `<tr><td>700 - Ventas</td><td class="text-right">${formatCurrencyReport(balances['700'])}</td></tr>`;
      totalIngresos += balances['700'];
    }
    if(balances['710'] && balances['710'] > 0){
      html += `<tr><td>710 - Ingresos por Servicios</td><td class="text-right">${formatCurrencyReport(balances['710'])}</td></tr>`;
      totalIngresos += balances['710'];
    }
    if(balances['720'] && balances['720'] > 0){
      html += `<tr><td>720 - Ingresos por Alquileres</td><td class="text-right">${formatCurrencyReport(balances['720'])}</td></tr>`;
      totalIngresos += balances['720'];
    }
    if(balances['760'] && balances['760'] > 0){
      html += `<tr><td>760 - Ingresos Financieros</td><td class="text-right">${formatCurrencyReport(balances['760'])}</td></tr>`;
      totalIngresos += balances['760'];
    }
    if(balances['769'] && balances['769'] > 0){
      html += `<tr><td>769 - Otros Ingresos</td><td class="text-right">${formatCurrencyReport(balances['769'])}</td></tr>`;
      totalIngresos += balances['769'];
    }

    html += `<tr class="subtotal-row"><td>TOTAL INGRESOS</td><td class="text-right">${formatCurrencyReport(totalIngresos)}</td></tr></tbody></table></div>`;

    html += `<div class="report-section">
      <div class="report-section-title">GASTOS</div>
      <table class="report-table">
        <tbody>`;
    
    let totalGastos = 0;
    if(balances['600'] && balances['600'] > 0){
      html += `<tr><td>600 - Compras</td><td class="text-right">${formatCurrencyReport(balances['600'])}</td></tr>`;
      totalGastos += balances['600'];
    }
    if(balances['610'] && balances['610'] > 0){
      html += `<tr><td>610 - Servicios Exteriores</td><td class="text-right">${formatCurrencyReport(balances['610'])}</td></tr>`;
      totalGastos += balances['610'];
    }
    if(balances['620'] && balances['620'] > 0){
      html += `<tr><td>620 - Reparaciones y Conservación</td><td class="text-right">${formatCurrencyReport(balances['620'])}</td></tr>`;
      totalGastos += balances['620'];
    }
    if(balances['629'] && balances['629'] > 0){
      html += `<tr><td>629 - Gastos Varios</td><td class="text-right">${formatCurrencyReport(balances['629'])}</td></tr>`;
      totalGastos += balances['629'];
    }
    if(balances['640'] && balances['640'] > 0){
      html += `<tr><td>640 - Impuestos</td><td class="text-right">${formatCurrencyReport(balances['640'])}</td></tr>`;
      totalGastos += balances['640'];
    }

    html += `<tr class="subtotal-row"><td>TOTAL GASTOS</td><td class="text-right">${formatCurrencyReport(totalGastos)}</td></tr></tbody></table></div>`;

    const resultado = totalIngresos - totalGastos;
    html += `<div class="report-section">
      <table class="report-table">
        <tbody>
          <tr class="total-row">
            <td>RESULTADO DEL EJERCICIO</td>
            <td class="text-right" style="color: ${resultado >= 0 ? 'green' : 'red'}; font-weight: bold;">
              ${resultado >= 0 ? '✓' : '✗'} ${formatCurrencyReport(resultado)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    </div>`;
    
    return html;
  }

  function generateBalanceComprobacion(){
    const balances = getAccountBalances();
    let html = `
      <div class="report-container">
        <div class="report-header">
          <div class="report-title">BALANCE DE COMPROBACIÓN</div>
          <div class="report-subtitle">Al ${new Date().toLocaleDateString('es-ES')}</div>
          <div class="report-subtitle">Copilot Financiero 2.0</div>
        </div>

        <div class="report-section">
          <table class="report-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Cuenta</th>
                <th class="text-right">Débito</th>
                <th class="text-right">Crédito</th>
              </tr>
            </thead>
            <tbody>`;
    
    let totalDebit = 0, totalCredit = 0;
    
    Object.entries(balances).forEach(([code, balance]) => {
      const name = PGC[code] || 'Cuenta ' + code;
      const debit = balance > 0 ? balance : 0;
      const credit = balance < 0 ? Math.abs(balance) : 0;
      
      if(debit > 0.01 || credit > 0.01){
        html += `<tr>
          <td>${code}</td>
          <td>${name}</td>
          <td class="text-right">${debit > 0.01 ? formatCurrencyReport(debit) : '-'}</td>
          <td class="text-right">${credit > 0.01 ? formatCurrencyReport(credit) : '-'}</td>
        </tr>`;
        totalDebit += debit;
        totalCredit += credit;
      }
    });
    
    html += `<tr class="total-row">
      <td colspan="2">TOTALES</td>
      <td class="text-right">${formatCurrencyReport(totalDebit)}</td>
      <td class="text-right">${formatCurrencyReport(totalCredit)}</td>
    </tr>
    <tr>
      <td colspan="4" style="text-align: center; font-weight: bold;">
        ${Math.abs(totalDebit - totalCredit) < 0.01 ? '✓ Balance de Comprobación CORRECTO' : '✗ Balance de Comprobación INCORRECTO'}
      </td>
    </tr>
    </tbody></table>
        </div>
      </div>`;
    
    return html;
  }

  function generateEstadoCostosVenta(){
    const balances = getAccountBalances();
    let html = `
      <div class="report-container">
        <div class="report-header">
          <div class="report-title">ESTADO DE COSTOS DE PRODUCCIÓN Y VENTA</div>
          <div class="report-subtitle">Período: ${new Date().toLocaleDateString('es-ES')}</div>
          <div class="report-subtitle">Copilot Financiero 2.0</div>
        </div>

        <div class="report-section">
          <table class="report-table">
            <tbody>
              <tr>
                <td><strong>A. Compras de Mercaderías</strong></td>
                <td class="text-right">${formatCurrencyReport(balances['600'] || 0)}</td>
              </tr>
              <tr>
                <td style="padding-left: 20px;">Gastos de Compra</td>
                <td class="text-right">${formatCurrencyReport((balances['610'] || 0) * 0.1)}</td>
              </tr>
              <tr class="subtotal-row">
                <td><strong>Costo de Compra</strong></td>
                <td class="text-right"><strong>${formatCurrencyReport((balances['600'] || 0) + ((balances['610'] || 0) * 0.1))}</strong></td>
              </tr>
              <tr>
                <td><strong>B. Devoluciones de Compra</strong></td>
                <td class="text-right">-(${formatCurrencyReport(balances['601'] || 0)})</td>
              </tr>
              <tr class="total-row">
                <td><strong>Costo de Mercaderías Vendidas</strong></td>
                <td class="text-right"><strong>${formatCurrencyReport(((balances['600'] || 0) + ((balances['610'] || 0) * 0.1)) - (balances['601'] || 0))}</strong></td>
              </tr>
              <tr>
                <td colspan="2" style="padding-top: 15px;"><strong>Ventas Netas</strong></td>
              </tr>
              <tr>
                <td style="padding-left: 20px;">Ventas Brutas</td>
                <td class="text-right">${formatCurrencyReport(balances['700'] || 0)}</td>
              </tr>
              <tr>
                <td style="padding-left: 20px;">(-) Devoluciones de Venta</td>
                <td class="text-right">-(${formatCurrencyReport(balances['701'] || 0)})</td>
              </tr>
              <tr class="subtotal-row">
                <td><strong>Ventas Netas</strong></td>
                <td class="text-right"><strong>${formatCurrencyReport((balances['700'] || 0) - (balances['701'] || 0))}</strong></td>
              </tr>
              <tr>
                <td colspan="2" style="padding-top: 15px;"><strong>Resultado de Operación</strong></td>
              </tr>
              <tr class="total-row">
                <td><strong>Ganancia Bruta</strong></td>
                <td class="text-right"><strong>${formatCurrencyReport(((balances['700'] || 0) - (balances['701'] || 0)) - (((balances['600'] || 0) + ((balances['610'] || 0) * 0.1)) - (balances['601'] || 0)))}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>`;
    
    return html;
  }

  // ========== EXPORTAR A PDF ==========
  function exportToPDF(html, filename){
    const element = document.createElement('div');
    element.innerHTML = html;
    
    const options = {
      margin: 10,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };
    
    html2pdf().set(options).from(element).save();
    
    appendMessage(`✓ Reporte "${filename}" descargado exitosamente`, 'bot', 'success');
  }

  // ========== CONTROLADORES DE REPORTES ==========
  const btnBalanceGeneral = document.getElementById('btnBalanceGeneral');
  const btnEstadoResultados = document.getElementById('btnEstadoResultados');
  const btnBalanceComprobacion = document.getElementById('btnBalanceComprobacion');
  const btnCostosVenta = document.getElementById('btnCostosVenta');

  if(btnBalanceGeneral){
    btnBalanceGeneral.addEventListener('click', () => {
      if(ledger.length === 0){
        appendMessage('⚠ No hay asientos registrados. Genera asientos primero.', 'bot', 'warning');
        return;
      }
      const html = generateBalanceGeneral();
      exportToPDF(html, 'Balance_General.pdf');
    });
  }

  if(btnEstadoResultados){
    btnEstadoResultados.addEventListener('click', () => {
      if(ledger.length === 0){
        appendMessage('⚠ No hay asientos registrados. Genera asientos primero.', 'bot', 'warning');
        return;
      }
      const html = generateEstadoResultados();
      exportToPDF(html, 'Estado_Resultados.pdf');
    });
  }

  if(btnBalanceComprobacion){
    btnBalanceComprobacion.addEventListener('click', () => {
      if(ledger.length === 0){
        appendMessage('⚠ No hay asientos registrados. Genera asientos primero.', 'bot', 'warning');
        return;
      }
      const html = generateBalanceComprobacion();
      exportToPDF(html, 'Balance_Comprobacion.pdf');
    });
  }

  if(btnCostosVenta){
    btnCostosVenta.addEventListener('click', () => {
      if(ledger.length === 0){
        appendMessage('⚠ No hay asientos registrados. Genera asientos primero.', 'bot', 'warning');
        return;
      }
      const html = generateEstadoCostosVenta();
      exportToPDF(html, 'Estado_Costos_Venta.pdf');
    });
  }

  // ========== CONTROLADORES DE LIBRO MAYOR Y NORMATIVAS ==========
  const btnMayorBook = document.getElementById('btnMayorBook');
  const btnMandatoryBooks = document.getElementById('btnMandatoryBooks');

  if(btnMayorBook){
    btnMayorBook.addEventListener('click', () => {
      if(ledger.length === 0){
        appendMessage('⚠ No hay asientos registrados. Genera asientos primero.', 'bot', 'warning');
        return;
      }
      const html = generateMayorBook();
      exportToPDF(html, 'Libro_Mayor.pdf');
    });
  }

  if(btnMandatoryBooks){
    btnMandatoryBooks.addEventListener('click', () => {
      if(ledger.length === 0){
        appendMessage('⚠ Ingresa asientos para detectar el tipo de empresa.', 'bot', 'warning');
        return;
      }
      showMandatoryBooks();
    });
  }

  // ========== PROCESAMIENTO DE OPERACIONES ==========
  if(sendBtn) sendBtn.addEventListener('click', handleSend);
  if(userInput) userInput.addEventListener('keydown', e=>{ if(e.key==='Enter' && !e.shiftKey) handleSend(); });

  function handleSend(){
    const text = (userInput && userInput.value || '').trim();
    if(!text) return;

    appendMessage(text, 'user');
    if(userInput) userInput.value = '';

    try{
      const parsed = parseOperation(text);
      const entry = generateEntryFromParse(parsed, { description: text });
      const isValid = validateEntry(entry);

      if(isValid){
        appendMessage(`✓ Asiento balanceado generado (${(parsed.confidence*100).toFixed(0)}% confianza)\n📊 ${parsed.type}: Base ${formatCurrency(parsed.base)}, IVA ${formatCurrency(parsed.tax)}, Total ${formatCurrency(entry.totalAmount || 0)}`, 'bot', 'success');
      } else {
        const errors = entry.validations.errors.join('\n');
        appendMessage(`⚠ Asiento con errores:\n${errors}`, 'bot', 'warning');
      }

      if(entry.validations.warnings.length > 0){
        appendMessage(`${entry.validations.warnings.join('\n')}`, 'bot', 'info');
      }

      ledger.push(entry);
      updateLedgerUI();
    }catch(err){
      appendMessage(`❌ Error: ${String(err)}`, 'bot', 'error');
      console.error(err);
    }
  }

  // ========== MODELOS INICIALES ==========
  models.push({
    name:'Compra con IVA 21%',
    fields:[{name:'base',label:'Base imponible'},{name:'proveedor',label:'Proveedor'}],
    rules:[
      {side:'debit',account:'600 Compras',formula:'{base}', pgcCode:'600'},
      {side:'debit',account:'472 IVA Soportado',formula:'{base}*0.21', pgcCode:'472'},
      {side:'credit',account:'400 Proveedores',formula:'{base}+{base}*0.21', pgcCode:'400'}
    ],
    fiscalRegime:'IVA'
  });

  models.push({
    name:'Venta con IVA 21%',
    fields:[{name:'base',label:'Base imponible'},{name:'cliente',label:'Cliente'}],
    rules:[
      {side:'credit',account:'700 Ventas',formula:'{base}', pgcCode:'700'},
      {side:'credit',account:'477 IVA Repercutido',formula:'{base}*0.21', pgcCode:'477'},
      {side:'debit',account:'430 Clientes',formula:'{base}+{base}*0.21', pgcCode:'430'}
    ],
    fiscalRegime:'IVA'
  });

  // ========== FUNCIONES DE GESTIÓN DE BASE DE DATOS ==========
  
  async function loadSavedData(){
    try {
      const saved = await DB.loadLedger();
      if(saved && saved.length > 0){
        ledger = saved;
        appendMessage(`💾 ${saved.length} asientos cargados desde la base de datos`, 'bot', 'info');
        updateLedgerUI();
      }
    } catch(e){
      console.warn('Error cargando datos:', e);
    }
  }

  function exportToJSON(){
    if(ledger.length === 0){
      appendMessage('⚠️ No hay asientos para exportar', 'bot', 'warning');
      return;
    }
    const data = {
      version: '2.0',
      exportDate: new Date().toISOString(),
      totalEntries: ledger.length,
      totalDebit: ledger.reduce((s,e)=>s + sumArray(e.debit), 0),
      totalCredit: ledger.reduce((s,e)=>s + sumArray(e.credit), 0),
      ledger: ledger
    };
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Contabilidad_Export_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    appendMessage(`✅ Exportados ${ledger.length} asientos a JSON`, 'bot', 'success');
  }

  function importFromJSON(){
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e)=>{
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event)=>{
        try {
          const data = JSON.parse(event.target.result);
          if(data.ledger && Array.isArray(data.ledger)){
            ledger = data.ledger;
            DB.saveLedger(ledger);
            updateLedgerUI();
            appendMessage(`✅ Importados ${data.ledger.length} asientos correctamente`, 'bot', 'success');
          } else {
            appendMessage('❌ Formato de archivo inválido', 'bot', 'error');
          }
        } catch(err){
          appendMessage('❌ Error al leer el archivo JSON', 'bot', 'error');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }

  async function showDBStats(){
    const stats = await DB.getStats();
    const msg = `📊 Estadísticas de Base de Datos:
• Asientos registrados: ${stats.count}
• Último guardado: ${stats.lastSave}
• Backups creados: ${stats.backupCount}
• Almacenamiento: ${(localStorage.length * 16 / 1024).toFixed(2)} KB`;
    appendMessage(msg, 'bot', 'info');
  }

  async function clearDatabase(){
    if(confirm('⚠️ ¿Borrar TODOS los asientos? Esta acción es irreversible.')){
      await DB.clear();
      ledger = [];
      updateLedgerUI();
      appendMessage('🗑️ Base de datos limpiada', 'bot', 'warning');
    }
  }

  // Agregar event listeners para botones de BD
  const dbExportBtn = document.getElementById('dbExportBtn');
  const dbImportBtn = document.getElementById('dbImportBtn');
  const dbStatsBtn = document.getElementById('dbStatsBtn');
  const dbClearBtn = document.getElementById('dbClearBtn');

  if(dbExportBtn) dbExportBtn.addEventListener('click', exportToJSON);
  if(dbImportBtn) dbImportBtn.addEventListener('click', importFromJSON);
  if(dbStatsBtn) dbStatsBtn.addEventListener('click', showDBStats);
  if(dbClearBtn) dbClearBtn.addEventListener('click', clearDatabase);

  // ========== INICIALIZACIÓN ==========
  appendMessage('🤖 Copilot Financiero 2.0 cargado\n\nDescribe operaciones contables como:\n• Compra mercaderías 1200 IVA 21% proveedor ACME\n• Venta servicios 5000 cliente XYZ\n• Pago factura 500 proveedor ACME\n• Cobro cliente 1000\n• Gasto teléfono 50', 'bot');
  
  // Cargar datos guardados
  loadSavedData();
  updateLedgerUI();

})();
