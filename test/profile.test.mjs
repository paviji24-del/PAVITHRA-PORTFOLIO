import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import profile from '../lib/profile.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Everything that ends up on the public page.
function publishedSource() {
  const files = ['lib/profile.js', 'components/FlowDiagram.js', 'app/page.js', 'app/layout.js'];
  return files.map((f) => readFileSync(join(root, f), 'utf8')).join('\n');
}

// Private words from the source CV, stored only as SHA-256 hashes so this
// test never contains the data it protects.
const PRIVATE_WORD_HASHES = new Set([
  'ea9320d395f97a1e4132295dd5b9ddb1383fa37aef1f45bac257b894dec88870',
  '3b3c3952230e29a66be1dd6c63d452237f6da39ca4744a9f4f4ea37c62e41aca',
  '298bab1136dcde8c0157190fa5374cbf36c33f79b13a7597da8027c5afe8dc31',
  '63b7cc6dd0c192e8f73170629701879816156027e44bbee145a7a8456a9a3517',
  'edf4116e7e5706756fb3cd529d1cf6fec44fd13a5b15b00c57d6993c9a15a01e',
  'cd833a6d0069a20c6e995a81b6615544c54c466054da1f8626acf21cb7818ab6',
]);

const sha = (w) => createHash('sha256').update(w.toLowerCase()).digest('hex');

test('no phone number, date of birth, pincode or blood group is published', () => {
  const text = publishedSource();
  assert.doesNotMatch(text, /\b\d{10}\b/, 'looks like a phone number');
  assert.doesNotMatch(text, /\b\d{2}-\d{2}-\d{4}\b/, 'looks like a date of birth');
  assert.doesNotMatch(text, /\b\d{6}\b/, 'looks like a pincode');
  assert.doesNotMatch(text, /\b(?:A|B|AB|O)\s?[+-]\s?ve\b/i, 'looks like a blood group');
});

test('no private names or street address are published', () => {
  const words = publishedSource().match(/[A-Za-z]+/g) ?? [];
  const leaked = words.filter((w) => PRIVATE_WORD_HASHES.has(sha(w)));
  assert.deepEqual(leaked, [], 'private words found in published source');
});

test('the test folder holds no raw private data either', () => {
  for (const f of readdirSync(join(root, 'test'))) {
    const text = readFileSync(join(root, 'test', f), 'utf8');
    assert.doesNotMatch(text, /\b\d{10}\b/);
  }
});

test('hero diagram has the stages it needs', () => {
  assert.ok(profile.education.find((e) => e.degree.startsWith('Higher')));
  assert.ok(profile.education.find((e) => e.degree.startsWith('B.Tech') && e.honour));
  assert.ok(profile.education.find((e) => e.degree.startsWith('M.Tech')));
  assert.ok(profile.experience.every((x) => x.years));
  assert.equal(profile.experience.filter((x) => x.current).length, 1, 'exactly one current role');
  assert.ok(profile.experience.find((x) => !x.current), 'a previous teaching role');
});

test('current role is listed first', () => {
  assert.equal(profile.experience[0].current, true);
  assert.match(profile.experience[0].title, /Training and Placement Officer/);
});
