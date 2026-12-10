import {test} from 'node:test';
import assert from 'node:assert/strict';
import {countries,validIban,profile,providerExamples,addressSources} from '../data.js';
test('nine countries and static profile',()=>{assert.equal(countries.length,9);for(const c of countries){const p=profile(c);assert.equal(p.first,'John');assert.equal(p.last,'Due');assert.equal(p.dob,'11.11.1999');assert.match(p.phone,/^\d+$/);assert.ok(!p.phone.includes('+'));assert.equal(c.address.length,4);assert.ok(c.banks.length>=3);}});
test('all published IBAN fixtures have valid check digits',()=>{for(const c of countries){for(const b of c.banks)if(b.fixture?.fields.IBAN)assert.ok(validIban(b.fixture.fields.IBAN,c.id),b.name);if(providerExamples[c.id])assert.ok(validIban(providerExamples[c.id].fields.IBAN,c.id));}});
test('reject invalid IBANs and country mismatches',()=>{assert.equal(validIban('NL02ABNA0123456780','NL'),false);assert.equal(validIban('NL02ABNA0123456789','DE'),false);assert.equal(validIban('CA123','CA'),false);});
test('CA and AU use local bank fields',()=>{for(const id of ['CA','AU'])assert.ok(countries.find(c=>c.id===id).local);});
test('reference addresses retain city, administrative region, postcode and source',()=>{
  const expected={DE:['Berlin','Berlin','10178'],CA:['Toronto','Ontario','M5H 2N2'],GB:['London','Greater London','WC1B 3DG'],IT:['Roma','Lazio','00186'],AT:['Wien','Wien','1010'],AU:['Sydney','NSW','2000'],FR:['Paris','Ile-de-France','75004'],NL:['Amsterdam','Noord-Holland','1011 PN'],CH:['Zurich','Zurich','8001']};
  for(const c of countries){assert.deepEqual(c.address.slice(1),expected[c.id]);assert.ok(new URL(addressSources[c.id]).protocol==='https:');}
});
