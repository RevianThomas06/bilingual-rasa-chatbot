'use strict';
const questions={en:['How do I add a document?','Can I use a scanned page?','What is the size limit?'],
  fr:['Comment ajouter un document ?','Et une page scannée ?','Quelle taille maximale ?']};
const historyByLang={en:[],fr:[]};
const draft={en:'',fr:''};
let lang='fr',remote=false,session=0,pending=false;
function add(l,text,reply){
  const list=historyByLang[l];
  const item=Model.answer(text,l,list.at(-1)?.context);
  list.push(reply?{...item,reply,intent:'Rasa REST',context:'Server session'}:item);
}
for(const l of ['en','fr']) questions[l].slice(0,2).forEach(q=>add(l,q));
function chat(l){
  const list=historyByLang[l];
  return panel(l==='en'?'English':'Français',`<div class="log" lang="${l}" role="log">${
    list.map(t=>`<div class="bubble user">${esc(t.text)}</div><div class="bubble">${esc(t.reply)}</div>`).join('')
    ||'<p>'+Model.replies[l].welcome+'</p>'}</div>
    <form data-lang="${l}">${field(l==='en'?'Your question':'Votre question',l,draft[l],'required maxlength="320"')}
      <button class="primary" ${pending?'disabled':''}>${l==='en'?'Ask':'Envoyer'}</button></form>`+
      actions(button(questions[l][2],'sample','',l)));
}
function render(){
  if(page===0){
    show('One task in two languages','Try a PDF question in either conversation. Each keeps its own context.',
      pair(chat('en'),chat('fr'))+actions(button(remote?'Use offline rules':'Connect local Rasa','switch'),
        pill(remote?'Local REST · port 5005':'Offline rules')),button('Clear conversations','clear'));
    document.querySelectorAll('.log').forEach(box=>{if(box.children.length>4) box.scrollTop=box.scrollHeight;});
  } else if(page===1){
    show('Follow the conversation','Inspect the sequence of questions, context and replies.',
      panel('Turn history',historyByLang[lang].map((t,i)=>`<article><small>${i+1} / ${esc(t.intent)} · ${esc(t.context||'No context')}</small>
      <h3>${esc(t.text)}</h3><p>${esc(t.reply)}</p></article>`).join('')||'<p>Ask a question first.</p>'),
      choose('Language','language',['Français','English'],lang==='fr'?'Français':'English'));
  } else {
    const last=historyByLang.en.at(-1);
    show('Listen to an English reply','Play the latest answer with a local English voice if your browser has one.',
      pair(panel('Latest answer',last?'<h3>'+esc(last.text)+'</h3><p>'+esc(last.reply)+'</p>':'<p>Ask a question in English first.</p>'),
        panel('Voice preview','<img src="docs/wave.svg" alt="">'+actions(button('Play reply','speak','primary'),button('Stop','stop'))+
        '<p>French replies stay in text. The Python example also supports offline speech.</p>')));
  }
}
function clear(){
  session++;
  for(const l of ['en','fr']){historyByLang[l]=[];draft[l]='';}
  window.speechSynthesis?.cancel();
}
function act(action,l){
  if(action==='switch'||action==='clear'){
    if(action==='switch') remote=!remote;
    clear();render();
  }
  if(action==='sample'){
    const input=el('[name='+l+']');
    input.value=draft[l]=questions[l][2];
    input.focus();
  }
  if(action==='stop') window.speechSynthesis?.cancel();
  if(action==='speak'){
    const reply=historyByLang.en.at(-1)?.reply;
    if(!reply) return notice('Ask an English question first.');
    const voice=window.speechSynthesis?.getVoices().find(v=>v.localService&&v.lang.startsWith('en'));
    if(!voice) return notice('No local English voice available. Read the text or try the Python demo.');
    const u=new SpeechSynthesisUtterance(reply);
    u.voice=voice;
    u.onerror=()=>notice('Playback unavailable. The reply is shown on screen.');
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
}
document.addEventListener('input',e=>{
  if(Object.hasOwn(draft,e.target.name)) draft[e.target.name]=e.target.value;
});
document.addEventListener('change',e=>{
  if(e.target.name==='language'){lang=e.target.value==='English'?'en':'fr';render();}
});
const sender=Date.now().toString(36);
document.addEventListener('submit',async e=>{
  e.preventDefault();
  const l=e.target.dataset.lang;
  const text=e.target.elements[l].value.trim();
  if(!text || pending) return;
  const request=session;
  try {
    if(remote){
      pending=true;render();
      const res=await fetch('http://127.0.0.1:5005/webhooks/rest/webhook',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({sender:sender+'-'+l+session,message:text}),signal:AbortSignal.timeout(8000)
      });
      if(!res.ok) throw Error('Rasa unavailable');
      const reply=(await res.json()).map(r=>r.text).filter(Boolean).join(' ');
      if(request!==session) return;
      if(!reply) throw Error('Empty response');
      add(l,text,reply);
    } else add(l,text);
    draft[l]='';
  } catch(err){notice('No reply from local Rasa. Check the setup or switch to offline rules.');}
  finally {pending=false;render();el('[name='+l+']')?.focus();}
});

render();
