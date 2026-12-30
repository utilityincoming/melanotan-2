import { optimize } from 'svgo';
import assert from 'node:assert/strict';
const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><style>g > rect.accent { fill: #ff0000 } g circle[data-mark] { stroke: #0000ff }</style><g><rect class="accent" width="8" height="8"/><circle data-mark="a" cx="12" cy="12" r="4"/></g></svg>';
const {data}=optimize(svg,{plugins:['inlineStyles']});
console.log('SVG test output',data);
assert.match(data, /<rect[^>]*style="[^"]*fill:\s*#ff0000/);
assert.match(data, /<circle[^>]*style="[^"]*stroke:\s*#0000ff/);
assert.match(optimize(svg,{multipass:true}).data,/viewBox="0 0 20 20"/);
console.log('PASS SVGO style matching and multipass optimization');
