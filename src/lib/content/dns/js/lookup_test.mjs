import { findAddresses } from './lookup.mjs';

console.log((await findAddresses('192.0.2.80')).join('\n'));
console.log((await findAddresses('2001:db8::80')).join('\n'));
