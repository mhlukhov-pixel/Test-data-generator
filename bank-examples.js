// Published illustrative values, not verified live accounts or provider sandbox credentials.
const records = {
  deutsche: ['DE','10070000','DE94100700001234567890','https://www.skydo.com/tools/iban/germany/deutsche-bank'],
  n26: ['DE','10011001','DE65100110011234567890','https://www.skydo.com/tools/iban/germany/n26-bank'],
  natwest: ['GB','NWBK','GB29NWBK60161331926819','https://wise.com/en-gb/iban/uk/natwest'],
  hsbc: ['GB','HBUK','GB02HBUK40051612722178','https://www.remitly.com/us/en/iban/united-kingdom/hsbc-uk-bank-plc'],
  intesa: ['IT','03069','IT16P0306939140100000000191','https://www.remitly.com/us/en/iban/italy/intesa-sanpaolo'],
  unicredit: ['IT','02008','IT29S0200801643000100471420','https://www.remitly.com/us/en/iban/italy/unicredit'],
  bpm: ['IT','05034','IT79A0503487084158250054032','https://ibangenerator.io/fr/?country=IT'],
  erste: ['AT','20111','AT622011148378248625','https://www.remitly.com/us/en/iban/austria/erste-bank-der-osterreichischen-sparkassen'],
  bankaustria: ['AT','12000','AT871200086154246829','https://www.remitly.com/us/en/iban/austria/unicredit-bank-austria-ag'],
  bnp: ['FR','30004','FR7630004008220001043764566','https://www.remitly.com/us/en/iban/france/bnp-paribas'],
  agricole: ['FR','14506','FR7614506000011234567899952','https://www.nordest-ediweb.credit-agricole.fr/NEP10EDIW/doc/REDIWEB_Guide_Utilisateur.pdf'],
  sg: ['FR','30003','FR7630003000000123456789040','https://www.skydo.com/tools/iban/france/societe-generale'],
  ing: ['NL','INGB','NL05INGB0006555869','https://www.remitly.com/us/en/iban/netherlands/ing-bank'],
  rabo: ['NL','RABO','NL73RABO1234567890','https://www.skydo.com/tools/iban/netherlands/rabobank-nederland'],
  post: ['CH','09000','CH0209000000100013997','https://www.remitly.com/us/en/iban/switzerland/postfinance-ag'],
  zkb: ['CH','00700','CH5300700001234567890','https://www.skydo.com/tools/iban/switzerland/zuercher-kantonalbank']
};
export const bankExamples = Object.fromEntries(Object.entries(records).map(([id,[country,bankCode,value,source]]) => [id,{
  kind:'format',country,bankCode,fields:{IBAN:value},source,
  note:'Опублікований приклад IBAN із кодом цього банку. Контрольна сума MOD-97 перевірена. Не підтверджує існування рахунку, національні перевірки або відкриття live checkout. Не для переказів.'
}]));
