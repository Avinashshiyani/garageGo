'use strict';

const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..', 'src', 'screens');
const errors = [];
const expected = ['index.tsx', 'style.ts'];
let screens = 0;

function inspect(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = entries.filter(e => e.isFile()).map(e => e.name);
  const dirs = entries.filter(e => e.isDirectory());
  const label = path.relative(path.resolve(__dirname, '..'), dir);
  const leaf = dir !== root && (files.length > 0 || !dirs.length || /^[A-Z]/.test(path.basename(dir)));
  if (leaf) {
    screens++;
    if (!/^[A-Z][A-Za-z0-9]*$/.test(path.basename(dir))) {
      errors.push(label + ' must have a PascalCase screen name.');
    }
    if (entries.length !== 2 || !expected.every(name => files.includes(name))) {
      errors.push(label + ' must contain exactly index.tsx and style.ts. Found ' +
        (entries.map(e => e.name).join(', ') || 'an empty folder') + '.');
    }
    return;
  }
  for (const entry of entries) {
    if (!entry.isDirectory()) errors.push(label + ' contains a loose file or link called ' + entry.name + '.');
    else inspect(path.join(dir, entry.name));
  }
}

if (fs.existsSync(root) && fs.lstatSync(root).isDirectory()) inspect(root);
else errors.push('Missing src/screens. Run this checker from scripts/ in the app repository.');
if (!screens) errors.push('No screen folders were found.');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Verified ' + screens + ' screen folders.');
}

