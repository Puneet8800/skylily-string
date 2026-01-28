#!/usr/bin/env node
const c = { cyan: '\x1b[36m', reset: '\x1b[0m', magenta: '\x1b[35m' };

const ops: Record<string, (s: string, ...args: string[]) => string> = {
  upper: s => s.toUpperCase(),
  lower: s => s.toLowerCase(),
  trim: s => s.trim(),
  reverse: s => s.split('').reverse().join(''),
  slug: s => s.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
  camel: s => s.replace(/[-_\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : ''),
  snake: s => s.replace(/([A-Z])/g, '_$1').toLowerCase().replace(/^_/, ''),
  title: s => s.replace(/\b\w/g, c => c.toUpperCase()),
  length: s => s.length.toString(),
  words: s => s.split(/\s+/).length.toString(),
  replace: (s, from, to) => s.replace(new RegExp(from, 'g'), to || ''),
  truncate: (s, len) => s.length > +len ? s.slice(0, +len) + '...' : s,
};

const args = process.argv.slice(2);
if (args.includes('--version')) { console.log('sky-string v1.0.0'); process.exit(0); }
if (args.includes('--help') || args.length === 0) {
  console.log(`\n${c.magenta}📝 sky-string${c.reset}\n\nUsage:\n  sky-string <op> <text>\n\nOps: ${Object.keys(ops).join(', ')}\n\nExamples:\n  sky-string upper "hello"\n  sky-string slug "Hello World"\n  sky-string replace "hello" "l" "L"\n`);
  process.exit(0);
}

const op = args[0];
const text = args[1] || '';
const extra = args.slice(2);

if (ops[op]) console.log(ops[op](text, ...extra));
else console.log('Unknown op');
