// Deploy as a web app. Store CONTACT_SHEET_ID and CONTACT_SHEET_SECRET in Script Properties.
function doPost(e) {
  try {
    if (!e.postData || e.postData.length > 30000) return contactResult(false);
    const envelope = JSON.parse(e.postData.contents);
    if (typeof envelope.body !== 'string' || typeof envelope.signature !== 'string') return contactResult(false);

    const properties = PropertiesService.getScriptProperties();
    const secret = properties.getProperty('CONTACT_SHEET_SECRET');
    const sheetId = properties.getProperty('CONTACT_SHEET_ID');
    if (!secret || !sheetId) return contactResult(false);

    const signature = Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(
      envelope.body, secret, Utilities.Charset.UTF_8
    )).replace(/=+$/, '');
    if (!contactSignatureMatches(signature, envelope.signature)) return contactResult(false);

    const { time, reference, email, name, reason, message } = JSON.parse(envelope.body);
    if (!Number.isSafeInteger(time) || Math.abs(Date.now() - time) > 120000 ||
        typeof reference !== 'string' || !/^[0-9a-f-]{36}$/.test(reference) ||
        [email, name, reason, message].some(value => typeof value !== 'string')) return contactResult(false);

    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    try {
      const sheet = SpreadsheetApp.openById(sheetId).getSheetByName('Inquiries');
      const lastRow = sheet.getLastRow();
      const alreadySaved = lastRow >= 2 && sheet.getRange(2, 6, lastRow - 1, 1)
        .createTextFinder(reference).matchEntireCell(true).findNext();
      if (!alreadySaved) {
        const fields = [new Date(time).toISOString(), email, name, reason, message, reference];
        // A leading apostrophe makes spreadsheet formulas and other coerced values literal text.
        sheet.appendRow(fields.map(value => "'" + value));
        SpreadsheetApp.flush();
      }
      return contactResult(true);
    } finally {
      lock.releaseLock();
    }
  } catch {
    console.error('Contact inquiry could not be saved.');
    return contactResult(false);
  }
}

function contactSignatureMatches(expected, actual) {
  if (expected.length !== actual.length) return false;
  let difference = 0;
  for (let index = 0; index < expected.length; index++) {
    difference |= expected.charCodeAt(index) ^ actual.charCodeAt(index);
  }
  return difference === 0;
}

function contactResult(saved) {
  return ContentService.createTextOutput(JSON.stringify({ saved }))
    .setMimeType(ContentService.MimeType.JSON);
}
