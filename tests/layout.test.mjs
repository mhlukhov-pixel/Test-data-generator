import {test} from 'node:test';
import assert from 'node:assert/strict';
import {defaultLayout,cleanLayout,layoutKey} from '../layout.js';
test('default layouts have exactly the three editable widgets',()=>{for(const mode of ['desktop','mobile']){const layout=defaultLayout(mode);assert.deepEqual(cleanLayout(layout,mode),layout);assert.deepEqual(layout.map(x=>x.id),['profile','bank','card']);assert.ok(!layout.some(x=>x.id==='countries'));}});
test('storage has separate mobile and desktop keys',()=>assert.notEqual(layoutKey('desktop'),layoutKey('mobile')));
test('layout sanitizer discards HTML and library metadata',()=>{const layout=defaultLayout('desktop').map(item=>({...item,content:'<img onerror=alert(1)>',el:{},minW:1}));assert.deepEqual(cleanLayout(layout,'desktop'),defaultLayout('desktop'));});
test('layout sanitizer rejects duplicates, invalid geometry and unknown IDs',()=>{const base=defaultLayout('desktop');for(const patch of [{id:'unknown'},{x:-1},{x:11,w:6},{h:31},{h:0},{y:Infinity},{w:NaN},{w:2.5},{y:101}])assert.equal(cleanLayout([{...base[0],...patch},...base.slice(1)],'desktop'),null);assert.equal(cleanLayout([base[0],base[0],base[2]],'desktop'),null);assert.equal(cleanLayout([],'desktop'),null);assert.equal(cleanLayout({},'desktop'),null);});
test('mobile layout cannot create horizontal overflow',()=>{const base=defaultLayout('mobile');assert.equal(cleanLayout([{...base[0],w:2},...base.slice(1)],'mobile'),null);assert.equal(cleanLayout([{...base[0],x:1},...base.slice(1)],'mobile'),null);});
