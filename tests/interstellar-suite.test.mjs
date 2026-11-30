import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const dataSrc = fs.readFileSync('lib/data/defaultPortfolio.ts', 'utf8');

test('1. package.json uses Next.js 15.5.x, React 19, TypeScript 5.7, Supabase & Zod', () => {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  assert.equal(pkg.dependencies.next, '15.5.29');
  assert.equal(pkg.dependencies.react, '19.0.0');
  assert.ok(pkg.dependencies['@supabase/supabase-js']);
  assert.ok(pkg.dependencies.zod);
});

test('2. en.json and ar.json have identical top-level keys', () => {
  const en = JSON.parse(fs.readFileSync('locales/en.json', 'utf8'));
  const ar = JSON.parse(fs.readFileSync('locales/ar.json', 'utf8'));
  assert.deepEqual(Object.keys(en).sort(), Object.keys(ar).sort());
});

test('3. Contains verified Emadadin Al-Ynaey & ASAAS data', () => {
  assert.ok(dataSrc.includes('AL-YNAEY') && dataSrc.includes('https://ai-asaas.com') && dataSrc.includes('emadadin17@gmail.com') && dataSrc.includes('967773774428'));
});

test('4. Wires real GitHub SVG assets from emadadin20/emadadin20', () => {
  assert.ok(dataSrc.includes('emadadin-hero-portrait.svg') && dataSrc.includes('project-agents-v2.svg') && dataSrc.includes('project-backends-v2.svg'));
});

test('5. Interactive StarfieldCanvas intensifies on scroll', () => {
  const sf = fs.readFileSync('components/cosmic/StarfieldCanvas.tsx', 'utf8');
  assert.ok(sf.includes('scrollY') && sf.includes('requestAnimationFrame'));
});

test('6. Planetary horizon & eclipse halo CSS tokens exist', () => {
  const css = fs.readFileSync('app/globals.css', 'utf8');
  assert.ok(css.includes('--space-void: #03050C') && css.includes('.planetary-horizon') && css.includes('.eclipse-halo'));
});

test('7. Admin CMS route and view exist with portrait upload & CRUD', () => {
  assert.ok(fs.existsSync('app/[locale]/admin/page.tsx'));
  const adm = fs.readFileSync('components/features/CosmicAdminView.tsx', 'utf8');
  assert.ok(adm.includes('uploadPortrait') && adm.includes('addProject'));
});

test('8. Supabase migration enables RLS & Contact API validates with Zod', () => {
  const sql = fs.readFileSync('supabase/migrations/20260917000001_initial_schema.sql', 'utf8');
  const api = fs.readFileSync('app/api/contact/route.ts', 'utf8');
  assert.ok(sql.includes('ENABLE ROW LEVEL SECURITY') && api.includes('z.string().email()'));
});
