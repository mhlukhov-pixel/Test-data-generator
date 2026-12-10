export const STRIPE = 'https://docs.stripe.com/testing#test-a-non-card-payment-method';
export const SEND = 'https://developer.sendpayments.com/user-guides/api-reference-guides/sandbox/testing-in-the-sandbox/example-routing-codes-and-ibans';
const bank = (id, name, domain, fixture = null) => ({id, name, domain, fixture});
const iban = (value, source, note = 'Приклад для sandbox провайдера. Відкриття банку в live checkout не підтверджене.') => ({fields: {IBAN: value}, source, note});
export const countries = [
  {id:'DE',flag:'🇩🇪',name:'Німеччина',currency:'EUR',dial:'49',phone:'0300000000',address:['Musterstrasse 12','Berlin','Berlin','10115'],banks:[
    bank('commerz','Commerzbank','commerzbank.de',iban('DE89370400440532013000',STRIPE)),bank('deutsche','Deutsche Bank','db.com'),bank('n26','N26','n26.com')]},
  {id:'CA',flag:'🇨🇦',name:'Канада',currency:'CAD',dial:'1',phone:'4165550100',address:['12 Example Street','Toronto','Ontario','M5V 2T6'],banks:[
    bank('rbc','RBC','rbcroyalbank.com'),bank('td','TD','td.com'),bank('bmo','BMO','bmo.com')],local:['Institution','Transit','Account']},
  {id:'GB',flag:'🇬🇧',name:'Велика Британія',currency:'GBP',dial:'44',phone:'07700900000',address:['12 Example Street','London','London','SW1A 1AA'],banks:[
    bank('barclays','Barclays','barclays.co.uk',iban('GB33BUKB20201555555555',SEND)),bank('natwest','NatWest','natwest.com'),bank('hsbc','HSBC','hsbc.co.uk')]},
  {id:'IT',flag:'🇮🇹',name:'Італія',currency:'EUR',dial:'39',phone:'0000000000',address:['Via Esempio 12','Roma','Roma','00118'],banks:[
    bank('intesa','Intesa Sanpaolo','intesasanpaolo.com'),bank('unicredit','UniCredit','unicredit.it'),bank('bpm','Banco BPM','bancobpm.it')]},
  {id:'AT',flag:'🇦🇹',name:'Австрія',currency:'EUR',dial:'43',phone:'0000000000',address:['Musterstrasse 12','Wien','Wien','1010'],banks:[
    bank('raiffeisen','Raiffeisen','raiffeisen.at',iban('AT483200000012345864',SEND)),bank('erste','Erste Bank','erstebank.at'),bank('bankaustria','Bank Austria','bankaustria.at')]},
  {id:'AU',flag:'🇦🇺',name:'Австралія',currency:'AUD',dial:'61',phone:'0491570006',address:['12 Example Street','Sydney','NSW','2000'],banks:[
    bank('stripe','Stripe sandbox','stripe.com',{fields:{BSB:'000000',Account:'000123456'},source:STRIPE,note:'Stripe AU BECS: успішний сценарій у sandbox. Не реквізити CommBank або ANZ.'}),
    bank('commbank','CommBank','commbank.com.au'),bank('anz','ANZ','anz.com.au'),bank('nab','NAB','nab.com.au')],local:['BSB','Account']},
  {id:'FR',flag:'🇫🇷',name:'Франція',currency:'EUR',dial:'33',phone:'0000000000',address:['12 Rue Exemple','Paris','Ile-de-France','75001'],banks:[
    bank('bnp','BNP Paribas','mabanque.bnpparibas'),bank('agricole','Credit Agricole','credit-agricole.fr'),bank('sg','Societe Generale','societegenerale.fr')]},
  {id:'NL',flag:'🇳🇱',name:'Нідерланди',currency:'EUR',dial:'31',phone:'0000000000',address:['Voorbeeldstraat 12','Amsterdam','Noord-Holland','1012 AB'],banks:[
    bank('abn','ABN AMRO','abnamro.nl',iban('NL02ABNA0123456789',SEND)),bank('ing','ING','ing.nl'),bank('rabo','Rabobank','rabobank.nl')]},
  {id:'CH',flag:'🇨🇭',name:'Швейцарія',currency:'CHF',dial:'41',phone:'0000000000',address:['Musterstrasse 12','Zurich','Zurich','8001'],banks:[
    bank('ubs','UBS','ubs.com',iban('CH5604835012345678009',SEND)),bank('post','PostFinance','postfinance.ch'),bank('zkb','ZKB','zkb.ch')]}
];
export const providerExamples = {
  IT: iban('IT60X0542811101000000123456',SEND,'Приклад SendPayments для перевірки формату. Належність до вибраного банку не підтверджена.'),
  FR: iban('FR7630006000011234567890189',SEND,'Приклад SendPayments для перевірки формату. Належність до вибраного банку не підтверджена.')
};
export function validIban(input, country) {
  const value = input.replace(/\s/g,'').toUpperCase();
  const lengths = {DE:22,GB:22,IT:27,AT:20,FR:27,NL:18,CH:21};
  if (!lengths[country] || value.length !== lengths[country] || !value.startsWith(country) || !/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(value)) return false;
  let remainder = 0;
  for (const char of value.slice(4) + value.slice(0,4)) {
    const digits = /[A-Z]/.test(char) ? String(char.charCodeAt(0)-55) : char;
    for (const digit of digits) remainder = (remainder*10 + Number(digit))%97;
  }
  return remainder === 1;
}
export function profile(country) {
  // Only NANP, UK and AU use reserved fiction ranges here; other countries keep an explicit placeholder.
  let phone = country.phone;
  const random = new Uint32Array(1); crypto.getRandomValues(random);
  if(country.id==='CA') phone = '41655501'+String(random[0]%100).padStart(2,'0');
  if(country.id==='GB') phone = '07700900'+String(random[0]%1000).padStart(3,'0');
  return {first:'John',last:'Due',dob:'11.11.1999',street:country.address[0],city:country.address[1],region:country.address[2],postal:country.address[3],phone};
}
