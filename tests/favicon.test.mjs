import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('ICO contains the unchanged supplied PNG and a valid directory',()=>{
  const png=readFileSync(new URL('../favicon.png',import.meta.url));
  const ico=readFileSync(new URL('../favicon.ico',import.meta.url));
  assert.equal(ico.readUInt16LE(0),0);
  assert.equal(ico.readUInt16LE(2),1);
  assert.equal(ico.readUInt16LE(4),1);
  assert.equal(ico[6],0);
  assert.equal(ico[7],0);
  assert.equal(ico.readUInt32LE(14),png.length);
  assert.equal(ico.readUInt32LE(18),22);
  assert.deepEqual(ico.subarray(22),png);
});
