import {readFileSync,writeFileSync} from 'node:fs';

// Package the original 256px PNG in an ICO container without modifying its pixels.
const png = readFileSync(new URL('../favicon.png',import.meta.url));
const header = Buffer.alloc(22);
header.writeUInt16LE(1,2);
header.writeUInt16LE(1,4);
header.writeUInt16LE(1,10);
header.writeUInt16LE(32,12);
header.writeUInt32LE(png.length,14);
header.writeUInt32LE(22,18);
writeFileSync(new URL('../favicon.ico',import.meta.url),Buffer.concat([header,png]));
