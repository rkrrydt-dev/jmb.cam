/**
 * Bot JMB : tableau → Google Form
 * Envoie chaque ligne du tableau comme une réponse dans TON formulaire.
 * Ligne 1 = les titres des questions, écrits exactement comme dans le formulaire.
 * Une ligne = une personne. Pour les cases à cocher, sépare les choix par « ; ».
 * Fonctionne seulement sur un formulaire dont tu es propriétaire ou éditeur.
 */
const MAX = 300; // nombre maximum de réponses envoyées à chaque lancement

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Bot JMB')
    .addItem('1. Choisir le formulaire', 'choisirFormulaire')
    .addItem('2. Envoyer les lignes vers le formulaire', 'envoyer')
    .addToUi();
}

function choisirFormulaire() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt('Lien du formulaire',
    'Colle le lien de MODIFICATION de ton Google Form (il finit par /edit).',
    ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const url = r.getResponseText().trim();
  try {
    const f = FormApp.openByUrl(url);
    PropertiesService.getDocumentProperties().setProperty('FORM_URL', url);
    ui.alert('Formulaire enregistré : ' + f.getTitle());
  } catch (e) {
    ui.alert("Impossible d'ouvrir ce formulaire. Vérifie que c'est le lien de modification d'un formulaire dont tu es propriétaire ou éditeur.");
  }
}

function envoyer() {
  const ui = SpreadsheetApp.getUi();
  const url = PropertiesService.getDocumentProperties().getProperty('FORM_URL');
  if (!url) { ui.alert("Choisis d'abord le formulaire : menu Bot JMB > 1. Choisir le formulaire."); return; }
  const form = FormApp.openByUrl(url);
  const sh = SpreadsheetApp.getActiveSheet();
  const data = sh.getDataRange().getValues();
  if (data.length < 2) { ui.alert('Le tableau est vide.'); return; }

  const head = data[0].map(h => String(h).trim());
  let st = head.indexOf('Envoyé');
  if (st === -1) { st = head.length; sh.getRange(1, st + 1).setValue('Envoyé'); }

  const items = {};
  form.getItems().forEach(it => { items[it.getTitle().trim()] = it; });
  const ignorees = head.filter((h, i) => i !== st && h && !items[h]);
  if (ignorees.length && ui.alert('Ces colonnes ne correspondent à aucune question et seront ignorées :\n' +
      ignorees.join('\n') + '\n\nContinuer ?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;

  let n = 0, err = 0;
  for (let r = 1; r < data.length && n < MAX; r++) {
    const row = data[r];
    if (row[st] === 'OK') continue;                                  // déjà envoyée : pas de doublon
    if (row.every((v, i) => i === st || v === '')) continue;         // ligne vide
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
      n++;
    } catch (e) {
      sh.getRange(r + 1, st + 1).setValue('Erreur : ' + e.message);
      err++;
    }
  }
  ui.alert(n + ' réponse(s) envoyée(s)' + (err ? ', ' + err + ' erreur(s) (voir la colonne Envoyé)' : '') + '.' +
    (n >= MAX ? '\nLimite de ' + MAX + ' atteinte : relance le bot pour envoyer la suite.' : ''));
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
    default: return null; // autres types : non gérés
  }
}
