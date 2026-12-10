import {bankExamples} from './bank-examples.js?v=20261210-iban';
export const STRIPE = 'https://docs.stripe.com/testing#test-a-non-card-payment-method';
export const SEND = 'https://developer.sendpayments.com/user-guides/api-reference-guides/sandbox/testing-in-the-sandbox/example-routing-codes-and-ibans';
export const cards = [
  {id:'visa',name:'Visa',number:'4005519200000004',expiry:'11/30',cvc:'111'},
  {id:'mastercard',name:'Mastercard',number:'2223000048400011',expiry:'11/30',cvc:'307'},
  {id:'unionpay',name:'UnionPay',number:'6243030000000001',expiry:'11/30',cvc:'737'}
];
const bank = (id, name, domain, fixture = null) => ({id, name, domain, fixture:fixture ?? bankExamples[id] ?? null});
const iban = (value, source, note = 'Приклад для sandbox провайдера. Відкриття банку в live checkout не підтверджене.') => ({fields: {IBAN: value}, source, note});
export const countries = [
  {id:'DE',flag:'🇩🇪',name:'Німеччина',currency:'EUR',dial:'49',phone:'015510827XXX',address:['Rathausstrasse 15','Berlin','Berlin','10178'],banks:[
    bank('commerz','Commerzbank','commerzbank.de',iban('DE89370400440532013000',STRIPE)),bank('deutsche','Deutsche Bank','db.com'),bank('n26','N26','n26.com')]},
  {id:'CA',flag:'🇨🇦',name:'Канада',currency:'CAD',dial:'1',phone:'4165550100',address:['100 Queen Street West','Toronto','Ontario','M5H 2N2'],banks:[
    bank('rbc','RBC','rbcroyalbank.com'),bank('td','TD','td.com'),bank('bmo','BMO','bmo.com')],local:['Institution','Transit','Account']},
  {id:'GB',flag:'🇬🇧',name:'Велика Британія',currency:'GBP',dial:'44',phone:'07700900000',address:['Great Russell Street','London','Greater London','WC1B 3DG'],banks:[
    bank('barclays','Barclays','barclays.co.uk',iban('GB33BUKB20201555555555',SEND)),bank('natwest','NatWest','natwest.com'),bank('hsbc','HSBC','hsbc.co.uk')]},
  {id:'IT',flag:'🇮🇹',name:'Італія',currency:'EUR',dial:'39',phone:'03519878XXX',address:['Piazza del Campidoglio 1','Roma','Lazio','00186'],banks:[
    bank('intesa','Intesa Sanpaolo','intesasanpaolo.com'),bank('unicredit','UniCredit','unicredit.it'),bank('bpm','Banco BPM','bancobpm.it')]},
  {id:'AT',flag:'🇦🇹',name:'Австрія',currency:'EUR',dial:'43',phone:'06816685XXX',address:['Friedrich-Schmidt-Platz 1','Wien','Wien','1010'],banks:[
    bank('raiffeisen','Raiffeisen','raiffeisen.at',iban('AT483200000012345864',SEND)),bank('erste','Erste Bank','erstebank.at'),bank('bankaustria','Bank Austria','bankaustria.at')]},
  {id:'AU',flag:'🇦🇺',name:'Австралія',currency:'AUD',dial:'61',phone:'0491570006',address:['483 George Street','Sydney','NSW','2000'],banks:[
    bank('stripe','Stripe sandbox','stripe.com',{fields:{BSB:'000000',Account:'000123456'},source:STRIPE,note:'Stripe AU BECS: успішний сценарій у sandbox. Не реквізити CommBank або ANZ.'}),
    bank('commbank','CommBank','commbank.com.au'),bank('anz','ANZ','anz.com.au'),bank('nab','NAB','nab.com.au')],local:['BSB','Account']},
  {id:'FR',flag:'🇫🇷',name:'Франція',currency:'EUR',dial:'33',phone:'0324256XXX',address:['29 Rue de Rivoli','Paris','Ile-de-France','75004'],banks:[
    bank('bnp','BNP Paribas','mabanque.bnpparibas'),bank('agricole','Credit Agricole','credit-agricole.fr'),bank('sg','Societe Generale','societegenerale.fr')]},
  {id:'NL',flag:'🇳🇱',name:'Нідерланди',currency:'EUR',dial:'31',phone:'0689892XXX',address:['Amstel 1','Amsterdam','Noord-Holland','1011 PN'],banks:[
    bank('abn','ABN AMRO','abnamro.nl',iban('NL02ABNA0123456789',SEND)),bank('ing','ING','ing.nl'),bank('rabo','Rabobank','rabobank.nl')]},
  {id:'CH',flag:'🇨🇭',name:'Швейцарія',currency:'CHF',dial:'41',phone:'0919836XXX',address:['Stadthausquai 17','Zurich','Zurich','8001'],banks:[
    bank('ubs','UBS','ubs.com',iban('CH5604835012345678009',SEND)),bank('post','PostFinance','postfinance.ch'),bank('zkb','ZKB','zkb.ch')]},
  {id:'IN',flag:'🇮🇳',name:'Індія',currency:'INR',dial:'91',phone:'0919836XXX',address:['Shahid Bhagat Singh Road','Mumbai','Maharashtra','400001'],banks:[
    bank('sbi','State Bank of India','sbi.co.in'),bank('hdfc','HDFC Bank','hdfcbank.com'),bank('icici','ICICI Bank','icicibank.com')],local:['IFSC','Account']},
  {id:'BR',flag:'🇧🇷',name:'Бразилія',currency:'BRL',dial:'55',phone:'41977643XXX',cpf:'234.518.125-76',address:['Viaduto do Cha 15','Sao Paulo','SP','01002-020'],banks:[
    bank('itau','Itau','itau.com.br'),bank('bradesco','Bradesco','banco.bradesco'),bank('nubank','Nubank','nubank.com.br')],local:['Bank','Branch','Account']}
];
export const addressSources = {
  DE: 'https://www.berlin.de/sehenswuerdigkeiten/3559880-3558930-rotes-rathaus.html',
  CA: 'https://www.toronto.ca/services-payments/venues-facilities-bookings/booking-city-facilities/civic-centres/',
  GB: 'https://cindex.camden.gov.uk/kb5/camden/cd/service.page?id=0msuvk-JaGI',
  IT: 'https://www.comune.roma.it/web/it/home.page',
  AT: 'https://www.wien.info/de/rathaus-stadtinformation-124820',
  AU: 'https://www.nsw.gov.au/visiting-and-exploring-nsw/walks-near-me/hidden-gems/city-of-sydney',
  FR: 'https://lannuaire.service-public.gouv.fr/ile-de-france/paris/34506f20-cf20-4c08-a9de-e56e680aa5ec',
  NL: 'https://data.amsterdam.nl/adressen/0363200012145295',
  CH: 'https://www.kultur.stadt-zuerich.ch/adressauskunft',
  IN: 'https://rbi.org.in/Scripts/contactus.aspx',
  BR: 'https://prefeitura.sp.gov.br/web/governo/w/acesso_a_informacao/177974'
};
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
export function validateLocalFields(country,fields) {
  if(country==='IN')return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(fields.IFSC||'')&&/^\d{6,18}$/.test(fields.Account||'')?'':'IFSC: 11 символів (4 літери, 0, 6 літер/цифр). Account: 6–18 цифр.';
  if(!['AU','CA','BR'].includes(country))return '';
  if(Object.values(fields).some(value=>!/^\d+$/.test(value)))return 'Локальні реквізити мають містити лише цифри.';
  if(country==='AU'&&(fields.BSB?.length!==6||!/^\d{5,9}$/.test(fields.Account||'')))return 'BSB: 6 цифр. Account: 5–9 цифр.';
  if(country==='CA'&&(fields.Institution?.length!==3||fields.Transit?.length!==5||!/^\d{5,12}$/.test(fields.Account||'')))return 'Institution: 3 цифри. Transit: 5 цифр. Account: 5–12 цифр.';
  if(country==='BR'&&(fields.Bank?.length!==3||!/^\d{1,5}$/.test(fields.Branch||'')||!/^\d{1,20}$/.test(fields.Account||'')))return 'Bank: 3 цифри. Branch: 1–5 цифр. Account: 1–20 цифр.';
  return '';
}
export function profile(country) {
  // User-supplied phone masks stay masked; only reserved CA/GB fiction ranges are randomized.
  let phone = country.phone;
  const random = new Uint32Array(1); crypto.getRandomValues(random);
  if(country.id==='CA') phone = '41655501'+String(random[0]%100).padStart(2,'0');
  if(country.id==='GB') phone = '07700900'+String(random[0]%1000).padStart(3,'0');
  return {first:'John',last:'Due',dob:'11.11.1999',street:country.address[0],city:country.address[1],region:country.address[2],postal:country.address[3],phone,...(country.cpf?{cpf:country.cpf}:{})};
}
