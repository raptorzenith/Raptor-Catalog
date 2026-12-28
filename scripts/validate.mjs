import fs from 'node:fs';
import {verify} from 'node:crypto';
import assert from 'node:assert/strict';
import Ajv from 'ajv/dist/2020.js';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const ajv=new Ajv({allowUnionTypes:true});
function schema(name){
 const validator=ajv.compile(read('schemas/'+name+'.schema.json'));
 return x=>assert.ok(validator(x),ajv.errorsText(validator.errors));
}
export const validate=schema('raptor');
const files=process.argv.slice(2);
if(files.length) for(const file of files) validate(read(file));
else{
 validate(read('raptor.json'));
 for(const type of fs.readdirSync('examples'))validate(read('examples/'+type+'/raptor.json'));
 const catalog=read('catalog.json');
 schema('catalog')(catalog);
 assert(verify('sha256',fs.readFileSync('catalog.json'),{key:fs.readFileSync('bundle.pub'),dsaEncoding:'ieee-p1363'},fs.readFileSync('catalog.sig')));
 const ids=new Set();
 for(const a of catalog.apps){
  const repo = ['Smart-Folder','Raptor-Luncher','Raptor-ToolBox'].find(r=>r.toLowerCase()===a.id);
  if(repo) assert.equal(a.url, 'https://github.com/raptorzenith/'+repo+'/releases/download/v'+a.version+'/'+repo.replace('-','')+'-Portable-x64-v'+a.version+'.exe');
  else assert.match(a.url,/^https:\/\/(www\.raptordev\.eu\/[a-z0-9-]+\/|github\.com\/raptorzenith\/Onde\/releases\/download\/[\w.-]+\/)[\w.-]+\.exe$/);
  assert(!a.url.includes('..'));
  assert.match(a.page,/^https:\/\/www\.raptordev\.eu\/[\w/-]*$/);
  assert(!ids.has(a.id+':'+a.channel));ids.add(a.id+':'+a.channel);
  assert.deepEqual(a,read('apps/'+a.id+'/package.json'));
 }
 assert.throws(()=>validate({...read('raptor.json'),id:'../bad'}));
}
console.log('Validated');
