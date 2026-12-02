/** Deploy as a web app executing as its owner. Keep the spreadsheet restricted.
 * Script properties: INTAKE_SPREADSHEET_ID and INTAKE_SECRET (32+ characters).
 * Only the Cloudflare server holds the matching secret. No public read endpoint.
 */
function doPost(e) {
  try {
    if (!e || !e.postData || e.postData.contents.length > 16000) return reply_({received:false});
    var envelope = JSON.parse(e.postData.contents);
    var properties = PropertiesService.getScriptProperties();
    var secret = properties.getProperty('INTAKE_SECRET');
    var spreadsheetId = properties.getProperty('INTAKE_SPREADSHEET_ID');
    if (!secret || secret.length < 32 || !spreadsheetId || typeof envelope.payload !== 'string'
        || typeof envelope.signature !== 'string' || !/^[a-f0-9]{64}$/.test(envelope.signature)) return reply_({received:false});
    var expected = Utilities.computeHmacSha256Signature(envelope.payload, secret, Utilities.Charset.UTF_8)
      .map(function(b) { return ('0' + ((b + 256) % 256).toString(16)).slice(-2); }).join('');
    var diff = 0;
    for (var i = 0; i < 64; i++) diff |= expected.charCodeAt(i) ^ envelope.signature.charCodeAt(i);
    if (diff !== 0) return reply_({received:false});
    var record = JSON.parse(envelope.payload);
    var submitted = Date.parse(record.createdAt);
    if (!Number.isFinite(submitted) || Math.abs(Date.now() - submitted) > 300000
        || typeof record.id !== 'string' || !/^[a-f0-9-]{36}$/.test(record.id)) return reply_({received:false});
    var d = record.data;
    if (!d || (record.kind !== 'contact' && record.kind !== 'source')) return reply_({received:false});
    var row, name;
    if (record.kind === 'contact') {
      if (!email_(d.email) || !/^[A-Z]{2}$/.test(d.state_code) || !text_(d.city,2,100) || !text_(d.body,20,4000)) return reply_({received:false});
      name = 'Contact requests';
      row = [record.id,record.createdAt,d.email,d.state_code,d.city,d.body,'New'];
    } else {
      if ((d.email !== null && !email_(d.email)) || !text_(d.url,1,2048) || !/^https?:\/\//i.test(d.url)
          || (d.title !== null && !text_(d.title,0,200)) || !text_(d.note,20,2000)) return reply_({received:false});
      name = 'Source submissions';
      row = [record.id,record.createdAt,d.email || '',d.url,d.title || '',d.note,'New'];
    }
    var lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) return reply_({received:false});
    try {
      var sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(name);
      if (!sheet || sheet.getRange(1,1).getValue() !== (record.kind === 'contact' ? 'Request ID' : 'Submission ID')) return reply_({received:false});
      // A retry of the identical signed request must not append a duplicate.
      if (sheet.getLastRow() > 1 && sheet.getRange(2,1,sheet.getLastRow()-1,1).createTextFinder(record.id).matchEntireCell(true).findNext()) return reply_({received:true,id:record.id});
      row = row.map(function(value) { return /^\s*[=+@-]/.test(value) ? "'" + value : value; });
      var next = sheet.getLastRow() + 1;
      if (next > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(),100);
      sheet.getRange(next,1,1,7).setNumberFormat('@').setValues([row]);
      SpreadsheetApp.flush();
      return reply_({received:true,id:record.id});
    } finally { lock.releaseLock(); }
  } catch (_) { return reply_({received:false}); }
}
function text_(value,min,max) { return typeof value === 'string' && value.length >= min && value.length <= max; }
function email_(value) { return text_(value,3,320) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); }
function reply_(body) { return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON); }
