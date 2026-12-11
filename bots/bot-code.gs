/**
 * Bot JMB : Google Sheets → Google Form (application web)
 * On colle le lien du tableau et le lien du formulaire, le bot fait le reste.
 * Ligne 1 du tableau = titres des questions (exactement comme dans le formulaire),
 * puis une ligne par personne. Cases à cocher : choix séparés par « ; ».
 */
const MAX = 300;

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Bot JMB : tableau → Google Form')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function lancer(sheetUrl, formUrl) {
  let ss, form;
  try { ss = SpreadsheetApp.openByUrl(String(sheetUrl).trim()); }
  catch (e) { throw new Error("Impossible d'ouvrir le Google Sheets. Vérifie le lien et que tu as bien accès au tableau."); }
  try { form = FormApp.openByUrl(String(formUrl).trim()); }
  catch (e) { throw new Error("Impossible d'ouvrir le Google Form. Colle le lien de MODIFICATION (il finit par /edit) d'un formulaire dont tu es propriétaire ou éditeur."); }

  const sh = ss.getSheets()[0];
  const data = sh.getDataRange().getValues();
  if (data.length < 2) throw new Error('Le tableau est vide : il faut les titres en ligne 1 et au moins une ligne de réponses.');

  const head = data[0].map(h => String(h).trim());
  let st = head.indexOf('Envoyé');
  if (st === -1) { st = head.length; sh.getRange(1, st + 1).setValue('Envoyé'); }

  const items = {};
  form.getItems().forEach(it => { items[it.getTitle().trim()] = it; });
  const ignorees = head.filter((h, i) => i !== st && h && !items[h]);
  if (!head.some((h, i) => i !== st && items[h])) throw new Error("Aucune colonne du tableau ne correspond à une question du formulaire. Les titres de la ligne 1 doivent être écrits exactement comme les questions.");

  let envoyees = 0, erreurs = 0, deja = 0;
  for (let r = 1; r < data.length && envoyees < MAX; r++) {
    const row = data[r];
    if (row[st] === 'OK') { deja++; continue; }
    if (row.every((v, i) => i === st || v === '')) continue;
    try {
      const resp = form.createResponse();
      head.forEach((h, i) => {
        const it = items[h], v = row[i];
        if (!it || v === '' || i === st) return;
        const ir = reponse(it, v);
        if (ir) resp.withItemResponse(ir);
      });
      resp.submit();
      sh.getRange(r + 1, st + 1).setValue('OK');
      envoyees++;
    } catch (e) {
      sh.getRange(r + 1, st + 1).setValue('Erreur : ' + e.message);
      erreurs++;
    }
  }
  let reste = 0;
  for (let r = 1; r < data.length; r++) if (data[r][st] !== 'OK' && !data[r].every((v, i) => i === st || v === '')) reste++;
  reste = Math.max(0, reste - envoyees - erreurs);
  return { formulaire: form.getTitle(), tableau: ss.getName(), envoyees, erreurs, deja, reste, ignorees, max: MAX };
}

function reponse(it, v) {
  const T = FormApp.ItemType;
  switch (it.getType()) {
    case T.TEXT: return it.asTextItem().createResponse(String(v));
    case T.PARAGRAPH_TEXT: return it.asParagraphTextItem().createResponse(String(v));
    case T.MULTIPLE_CHOICE: return it.asMultipleChoiceItem().createResponse(String(v));
    case T.LIST: return it.asListItem().createResponse(String(v));
    case T.CHECKBOX: return it.asCheckboxItem().createResponse(String(v).split(/\s*;\s*/));
    case T.SCALE: return it.asScaleItem().createResponse(Number(v));
    case T.DATE: return it.asDateItem().createResponse(v instanceof Date ? v : new Date(v));
    default: return null;
  }
}
