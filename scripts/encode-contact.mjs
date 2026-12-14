// Encodes a contact detail for src/data/site.ts, so it is never stored or served as plain text.
// Usage: node scripts/encode-contact.mjs "<value>"
// It is scrambling, not encryption: it keeps harvesting bots out, not a determined person.
const KEY = 'sirakova';
const v = process.argv[2];
if (!v) { console.error('Usage: node scripts/encode-contact.mjs "<value>"'); process.exit(1); }
const x = [...v].map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ KEY.charCodeAt(i % KEY.length))).join('');
console.log(Buffer.from([...x].reverse().join(''), 'latin1').toString('base64'));
