// Fiches informatives uniquement. Aucun chemin ou ordre d’exécution n’est exporté.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
const schema = JSON.parse(fs.readFileSync(new URL('../schemas/raptor.schema.json',import.meta.url)));
const validate = new Ajv2020({allErrors:true}).compile(schema);

const root = fileURLToPath(new URL('../../', import.meta.url));
const projects = JSON.parse(fs.readFileSync(path.join(root,'raptor-local.json'),'utf8'));
assert(Array.isArray(projects) && projects.length);
const ids = new Set();
const cards = [];
for (const folder of projects) {
  assert.match(folder,/^[A-Za-z0-9][A-Za-z0-9-]*$/);
  const file = path.join(root, folder, 'raptor.json');
  const app = JSON.parse(fs.readFileSync(file, 'utf8'));
  assert(validate(app),folder+' '+JSON.stringify(validate.errors));
  const {id, name, type, category, description, version} = app;
  assert.equal(app.schemaVersion, '1.0', file);
  assert.equal(id, folder.toLowerCase(), file);
  assert(!ids.has(id));
  ids.add(id);
  const {fr, en} = description;
  for (const field of [name, type, category, fr, en])
    assert(typeof field === 'string' && field.trim() && field.length < 2048, file);
  if (version !== null) assert.match(version, /^\d+\.\d+\.\d+(?:[-+][\w.+-]+)?$/);
  const pkg = path.join(root, folder, 'package.json');
  if (fs.existsSync(pkg)) assert.equal(version, JSON.parse(fs.readFileSync(pkg)).version ?? null);
  if (!['Raptor-Hub','Raptor-Catalog'].includes(folder))
    cards.push({id, name, type, category, fr, en, version});
}
const target = path.join(root,'Raptor-Hub','discovery.json');
const output = JSON.stringify(cards,null,2)+'\n';
if (process.argv.includes('--write')) fs.writeFileSync(target,output);
else assert.equal(fs.readFileSync(target,'utf8').replaceAll('\r\n','\n'),output,'Regenerate discovery.json with --write');
console.log(ids.size,'manifests,',cards.length,'discovery cards');
