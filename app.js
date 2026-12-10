import {countries,profile,validIban,providerExamples,addressSources,validateLocalFields,cards} from './data.js?v=20261210-iban';
import {initWidgets} from './widgets.js?v=20261210-widgets';
const $ = id => document.getElementById(id);
const icons = () => window.lucide?.createIcons();
let country,bank,person,toastTimer;
function node(tag,attrs={},text='') {const el=document.createElement(tag);for(const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);el.textContent=text;return el;}
function icon(name){return node('i',{'data-lucide':name});}
function toast(text){$('toast').textContent=text;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),2200);}
export async function copy(value) {
  try {
    if(navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
    else {
      const area=node('textarea',{'aria-label':'Копіювання'});area.value=value;area.style.position='fixed';area.style.top='0';area.style.opacity='0';document.body.append(area);area.select();area.setSelectionRange(0,value.length);
      const ok=document.execCommand('copy');area.remove();if(!ok) throw new Error('Clipboard unavailable');
    }
    toast('Скопійовано');
  } catch {toast('Не вдалося скопіювати. Дозволь доступ до буфера обміну.');}
}
function field(label,value,{wide=false,prefix='',copyValue=value}={}) {
  const wrap=node('div',{class:'field'+(wide?' wide':'')});const content=node('div',{class:'field-content'});content.append(node('label',{},label+(prefix?' · '+prefix:'')));const out=node('output');out.append(document.createTextNode(value));content.append(out);
  const button=node('button',{class:'copy',type:'button',title:'Копіювати: '+label,'aria-label':'Копіювати: '+label});button.append(icon('copy'));button.addEventListener('click',()=>copy(copyValue));wrap.append(content,button);return wrap;
}
function selectCard(id){
  const selected=cards.find(card=>card.id===id);
  for(const tab of $('cards').children)tab.setAttribute('aria-selected',String(tab.dataset.card===id));
  $('card-result').replaceChildren(
    field('Номер картки',selected.number.match(/.{1,4}/g).join(' '),{wide:true,copyValue:selected.number}),
    field('Термін дії',selected.expiry),field('CVC',selected.cvc)
  );icons();
}
$('cards').replaceChildren(...cards.map(card=>{const tab=node('button',{role:'tab','aria-selected':'false','data-card':card.id,title:card.name});tab.append(icon('credit-card'),node('span',{},card.name));tab.addEventListener('click',()=>selectCard(card.id));return tab;}));
selectCard('visa');
function renderProfile(){const values=[['Ім’я',person.first],['Прізвище',person.last],['Дата народження',person.dob],['Телефон',person.phone],['Вулиця',person.street],['Місто',person.city],['Регіон',person.region],['Postal code',person.postal]];if(person.cpf)values.push(['CPF',person.cpf]);$('profile').replaceChildren(...values.map(([k,v])=>field(k,v,k==='Телефон'?{prefix:'+'+country.dial}:k==='CPF'?{wide:true}:{})));$('phone-note').textContent=person.phone.endsWith('XXX')?'Маскований телефон: останні 3 цифри приховані. Не повний номер.':['CA','GB','AU'].includes(country.id)?'Телефон: діапазон для вигаданих номерів; OTP недоступний.':'Телефон: заповнювач, не активний номер.';$('address-source').href=addressSources[country.id];}
const key=()=>`qa-desk-v1:${country.id}:${bank.id}`;
function customFixture(){try {const data=JSON.parse(localStorage.getItem(key()));return data&&typeof data==='object'&&Object.values(data).every(v=>typeof v==='string')?data:null;}catch{return null;}}
function renderBank(){
  for(const tab of $('banks').children)tab.setAttribute('aria-selected',String(tab.dataset.bank===bank.id));
  const saved=customFixture();const fixture=saved?{fields:saved,note:'Власні QA-реквізити. Локальний запис, не перевірений провайдером.'}:bank.fixture;
  const result=$('bank-result');result.replaceChildren();
  if(fixture){const heading=node('div',{class:'result-heading'});heading.append(node('span',{class:'badge'},saved?'Власний QA-набір':fixture.kind==='format'?'Приклад IBAN':'Sandbox провайдера'));if(fixture.source)heading.append(node('a',{class:'source',href:fixture.source,target:'_blank',rel:'noopener noreferrer'},'Джерело ↗'));result.append(heading);const fields=node('div',{class:'fields'});for(const [label,value] of Object.entries(fixture.fields))fields.append(field(label,value,{wide:true}));result.append(fields,node('p',{class:'bank-note'},fixture.note));}
  else {const empty=node('div',{class:'empty'});empty.append(node('strong',{},'Немає підтверджених QA-реквізитів'),node('p',{class:'footnote'},'Для '+bank.name+' додай погоджений тестовий набір нижче.'));result.append(empty);
    if(providerExamples[country.id]){const sample=providerExamples[country.id];const details=node('details',{class:'sample'});details.append(node('summary',{},'Загальний приклад IBAN (не вибраного банку)'));const fields=node('div',{class:'fields'});fields.append(field('IBAN',sample.fields.IBAN,{wide:true}));details.append(fields,node('a',{class:'source',href:sample.source,target:'_blank',rel:'noopener noreferrer'},'Джерело ↗'),node('p',{class:'bank-note'},sample.note));result.append(details);}}
  const labels=country.local||['IBAN'];$('custom-fields').replaceChildren(...labels.map(label=>{const el=node('label',{},label);const input=node('input',{name:label,required:'',autocomplete:'off',spellcheck:'false','aria-label':label,maxlength:'40'});input.value=saved?.[label]||'';el.append(input);return el;}));$('form-error').textContent='';icons();
}
function selectBank(id){bank=country.banks.find(b=>b.id===id);$('custom').open=false;renderBank();}
function selectCountry(id){country=countries.find(c=>c.id===id);person=profile(country);for(const tab of $('countries').children)tab.setAttribute('aria-selected',String(tab.dataset.country===id));$('country-name').textContent=country.name;$('currency').textContent=country.currency;$('bank-count').textContent=country.banks.length+' банки';
  $('banks').replaceChildren(...country.banks.map(b=>{const button=node('button',{role:'tab','aria-selected':'false','data-bank':b.id,title:b.name});const logo=node('span',{class:'logo','aria-hidden':'true'},b.name.slice(0,2).toUpperCase());const image=node('img',{src:'https://www.google.com/s2/favicons?domain='+encodeURIComponent(b.domain)+'&sz=64',alt:'',referrerpolicy:'no-referrer'});image.addEventListener('error',()=>image.remove());logo.append(image);button.append(logo,node('span',{},b.name));button.addEventListener('click',()=>selectBank(b.id));return button;}));
  const ready=country.banks.filter(b=>b.fixture||(()=>{try{return !!localStorage.getItem(`qa-desk-v1:${id}:${b.id}`);}catch{return false;}})());const pool=ready.length?ready:country.banks;const rnd=new Uint32Array(1);crypto.getRandomValues(rnd);renderProfile();selectBank(pool[rnd[0]%pool.length].id);try{sessionStorage.setItem('qa-desk-country',id);}catch{}icons();
}
$('countries').replaceChildren(...countries.map(c=>{const tab=node('button',{role:'tab','aria-selected':'false','data-country':c.id,title:c.name,'aria-label':c.name});tab.append(node('span',{class:'flag','aria-hidden':'true'},c.flag),node('span',{},c.id));tab.addEventListener('click',()=>selectCountry(c.id));return tab;}));
for(const id of ['countries','banks','cards']) $(id).addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const buttons=[...$(id).children];const current=buttons.indexOf(document.activeElement);const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(current+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[next].focus();buttons[next].click();});
$('refresh').addEventListener('click',()=>{person=profile(country);renderProfile();icons();toast('Профіль оновлено');});
$('fixture-form').addEventListener('submit',event=>{event.preventDefault();const fields=Object.fromEntries(new FormData(event.currentTarget));for(const name of Object.keys(fields))fields[name]=fields[name].trim().replace(/\s/g,'').toUpperCase();if(fields.IBAN&&!validIban(fields.IBAN,country.id)){$('form-error').textContent='IBAN: перевір країну, довжину та контрольну суму.';return;}const localError=validateLocalFields(country.id,fields);if(localError){$('form-error').textContent=localError;return;}try{localStorage.setItem(key(),JSON.stringify(fields));renderBank();toast('Збережено локально');}catch{$('form-error').textContent='Браузер не дозволяє локальне збереження.';}});
$('remove').addEventListener('click',()=>{try{localStorage.removeItem(key());renderBank();toast('Власний набір видалено');}catch{toast('Не вдалося видалити запис');}});
let initial='NL';try{const stored=sessionStorage.getItem('qa-desk-country');if(countries.some(c=>c.id===stored))initial=stored;}catch{}selectCountry(initial);
initWidgets({notify:toast,icons});
