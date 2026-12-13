const SHEET_NAME = 'Solicitudes';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const promoId = String(data.promo_id || '').trim();
    const correo = String(data.correo || '').trim().toLowerCase();
    const telefono = String(data.telefono || '').replace(/\D/g, '');
    if (promoId !== 'promo_10' || !correo || !telefono) return json({ status: 'error', message: 'Datos incompletos' });
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME) || SpreadsheetApp.getActiveSpreadsheet().insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(['Fecha', 'Nombre', 'Correo', 'Telefono', 'Promo_ID', 'Monto']);
    const rows = sheet.getDataRange().getValues().slice(1);
    const duplicate = rows.some(row => String(row[4]).trim() === promoId && (String(row[2]).trim().toLowerCase() === correo || String(row[3]).replace(/\D/g, '') === telefono));
    if (duplicate) return json({ status: 'duplicado' });
    sheet.appendRow([new Date(), String(data.nombre || '').trim(), correo, telefono, promoId, Number(data.monto || 10)]);
    return json({ status: 'ok' });
  } finally { lock.releaseLock(); }
}

function json(body) { return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON); }
