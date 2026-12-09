import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
test('vocabulary entries carry actionable selection guidance and consistent documentation',async()=>{
const root=new URL('../skills/shadcn-interaction-design/references/',import.meta.url);
const {entries}=JSON.parse(await readFile(new URL('design-vocabulary.json',root),'utf8'));
const doc=await readFile(new URL('design-vocabulary.md',root),'utf8');
assert.equal(new Set(entries.map(e=>e.id)).size,entries.length);
for(const e of entries){for(const k of ['definition','useWhen','avoidWhen','motion','source'])assert.ok(e[k]?.length>10,`${e.id}: ${k}`);for(const k of ['keywords','variants','alternatives','interaction'])assert.ok(e[k]?.length,`${e.id}: ${k}`);assert.ok(doc.includes(e.name));assert.equal(new URL(e.source).protocol,'https:')}
for(const id of ['range-slider','connected-workflow','detents','elastic-feedback'])assert.ok(entries.some(e=>e.id===id));
});
