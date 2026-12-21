const {test} = require('node:test');
const assert = require('node:assert/strict');
const m = require('../engine.js');

test('bilingual scan follow-ups keep PDF context',()=>{
  for(const [l,q] of [['en','Can I use a scanned page?'],['fr','Et une page scannée ?']]){
    const a=m.answer(q,l,'PDF');
    assert.equal(a.intent,'scan');
    assert.equal(a.reply,m.replies[l].scan);
    assert.equal(a.context,'PDF');
  }
});
test('pronouns require previous context',()=>{
  assert.equal(m.answer('And it?','en').intent,'clarify');
  assert.equal(m.answer('Et ça ?','fr','PDF').intent,'upload');
});
test('size questions have priority and unknown messages have a fallback',()=>{
  assert.equal(m.answer('How large can my PDF be?','en').intent,'size');
  assert.equal(m.answer('Merci','fr').intent,'other');
  assert.throws(()=>m.answer('Hola','xx'));
});
