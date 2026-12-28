import test from 'node:test';
import assert from 'node:assert/strict';
import {projects,matchingProjects,validateBrief,briefMarkdown} from '../public/model.js';
const sample={category:'Industrial',objective:'Plan a synthetic warehouse concept.',timeline:'Exploring options',site:'Site identified',constraints:'Site access to be confirmed.'};
test('all three fictional project concepts have distinct IDs and original illustration paths',()=>{
 assert.equal(projects.length,3);assert.equal(new Set(projects.map(x=>x.id)).size,3);
 assert.ok(projects.every(p=>p.image.startsWith('/assets/')&&p.scope.length&&p.considerations.length));
});
test('filters return only matching category and reset',()=>{
 assert.equal(matchingProjects('industrial')[0].id,'logistics-hall');
 assert.equal(matchingProjects('commercial')[0].id,'workplace-courtyard');
 assert.equal(matchingProjects('infrastructure')[0].id,'transit-support-hub');
 assert.equal(matchingProjects('all').length,3);
 assert.deepEqual(matchingProjects('unknown'),[]);
});
test('valid brief normalized and accepted',()=>{
 const {brief,errors}=validateBrief({...sample,objective:'  A valid synthetic concept.  '});
 assert.deepEqual(errors,[]);assert.equal(brief.objective,'A valid synthetic concept.');
});
test('invalid categories, timing and missing content rejected',()=>{
 const {errors}=validateBrief({category:'fake',objective:'short',timeline:'yesterday',site:'unknown'});
 assert.equal(errors.length,4);assert.throws(()=>briefMarkdown({}));
});
test('length caps and trimmed required content enforced',()=>{
 assert.ok(validateBrief({...sample,objective:'   '}).errors.length);
 assert.ok(validateBrief({...sample,constraints:'x'.repeat(1001)}).errors.length);
 assert.ok(validateBrief({...sample,objective:'x'.repeat(1001)}).errors.length);
});
test('download contains all selected values and explicitly says fictional local',()=>{
 const d=briefMarkdown(sample);
 assert.match(d,/Fictional website demonstration/);assert.match(d,/No inquiry has been sent/);
 assert.match(d,/Industrial/);assert.match(d,/Site access to be confirmed/);
});
test('optional constraints default and HTML-like input rendered non-executable',()=>{
 const s=briefMarkdown({...sample,objective:'A test <script>alert(1)</script>',constraints:''});
 assert.match(s,/Not specified/);assert.doesNotMatch(s,/<script>/);assert.match(s,/&lt;script&gt;/);
});
