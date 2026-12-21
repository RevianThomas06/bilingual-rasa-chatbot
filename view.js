'use strict';
// Plain text is escaped at the boundary. Layout helpers compose trusted markup.
const el = selector => document.querySelector(selector);
const esc = value => String(value).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[c]);
const button = (text, action, cls='', value='') =>
  `<button type="button" data-action="${action}" data-value="${esc(value)}" class="${cls}">${text}</button>`;
const go = (text, index) => button(text+' &nbsp; →', 'go', 'primary', index);
const field = (label, name, value, attrs='') =>
  `<label>${label}<input name="${name}" value="${esc(value)}" ${attrs}></label>`;
const choose = (label, name, values, value) =>
  `<label>${label}<select name="${name}">${values.map(v =>
    `<option${v===value?' selected':''}>${esc(v)}</option>`).join('')}</select></label>`;
const pair = (one,two,cls='') => `<div class="pair ${cls}">${one}${two}</div>`;
const panel = (title,body,cls='') => `<section class="${cls}">${title?`<h2>${title}</h2>`:''}${body}</section>`;
const pill = text => `<span class="pill">${text}</span>`;
const row = (a,b) => `<div class="row"><span>${a}</span><strong>${b}</strong></div>`;
const actions = (...buttons) => `<div class="actions">${buttons.join('')}</div>`;
const metrics = data => `<div class="metrics">${data.map(([a,b,c])=>
  `<section><small>${a}</small><strong>${b}</strong><p>${c}</p></section>`).join('')}</div>`;
function table(head, data) {
  return `<div class="scroll" tabindex="0" role="region" aria-label="${esc(head.join(', '))}"><table><thead><tr>${
    head.map(h=>`<th scope="col">${h}</th>`).join('')
  }</tr></thead><tbody>${data.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function bars(data, max=Math.max(...data.map(d=>d[1]),1)){
  return data.map(([label,value,display])=>`<div class="bar">${row(label,display??value)}
    <div><i style="width:${Math.min(100,value*100/max)}%"></i></div></div>`).join('');
}
let page = 0;
let messageTimer;
function notice(message) {
  el('#notice').textContent = message;
  clearTimeout(messageTimer);
  messageTimer = setTimeout(()=>{el('#notice').textContent=''},3600);
}
function show(title, description, body, tool='') {
  document.querySelectorAll('nav button').forEach((b,i)=>{
    if(i===page) b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  });
  const prev = document.activeElement;
  const id = prev?.getAttribute('name');
  el('main').innerHTML = `<div class="heading"><div><h1>${title}</h1><p>${description}</p></div>${tool}</div>${body}`;
  if (id) el('[name="'+CSS.escape(id)+'"]')?.focus({preventScroll:true});
}
function navigate(i) {
  page = Number(i);
  render();
  el('main').focus({preventScroll:true});
  window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if (!b) return;
  if (b.id==='reset') { location.reload(); return; }
  const {action, value}=b.dataset;
  if (action==='go') navigate(value);
  else if (action) act(action,value);
});
