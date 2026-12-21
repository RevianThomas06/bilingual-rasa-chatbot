'use strict';
const Model = (()=>{
  const replies={
    en:{
      welcome:'Hello! Ask me about uploading a document.',
      upload:'Open Upload and choose a PDF with selectable text.',
      scan:'A scan needs a text layer. Run text recognition first, then upload the searchable PDF.',
      size:'This demo accepts a single PDF up to 10 MB.',
      clarify:'Which document do you mean? Ask me how to upload a PDF first.',
      other:'I can help with PDF uploads, scanned pages and file size.'
    },
    fr:{
      welcome:'Bonjour ! Posez-moi une question sur l’import de documents.',
      upload:'Ouvrez la section Importer et choisissez un PDF contenant du texte sélectionnable.',
      scan:'Pour un document scanné, utilisez d’abord la reconnaissance de texte. Importez ensuite le PDF consultable.',
      size:'Cette démo accepte un fichier PDF de 10 Mo maximum.',
      clarify:'De quel document parlez-vous ? Demandez-moi comment importer un PDF.',
      other:'Je peux vous aider avec les PDF, les pages scannées et la taille des fichiers.'
    }
  };
  function answer(text,lang,context=''){
    if(!Object.hasOwn(replies,lang)) throw Error('Unsupported language');
    const s=text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    let intent='other';
    if(/\b(scan\w*|image|photo|numeris\w*|ocr)\b/.test(s)) intent='scan';
    else if(/\b(size|large|taille|gros|limit\w*|mb|mo)\b/.test(s)) intent='size';
    else if(/\b(upload|add|document|pdf|import\w*|ajout\w*|fichier)\b/.test(s)) intent='upload';
    else if(/\b(hello|hey|bonjour|salut|hi)\b/.test(s)) intent='welcome';
    else if(/\b(it|that|celui|elle|ca|lui)\b/.test(s)) intent=context==='PDF'?'upload':'clarify';
    const next=['upload','scan','size'].includes(intent)?'PDF':context;
    return {text,reply:replies[lang][intent],lang,intent,context:next};
  }
  return {answer,replies};
})();
if (typeof module !== 'undefined') module.exports = Model;
