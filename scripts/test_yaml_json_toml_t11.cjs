// Focused T11 regression check: node scripts/test_yaml_json_toml_t11.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../src/yaml-json-toml-converter.html'), 'utf8');
const ctx = vm.createContext({ TextEncoder });
vm.runInContext(html.split('/* ===== ZONE 3 START: Pure Logic Engine ===== */')[1].split('/* ===== ZONE 3 END ===== */')[0], ctx);
let count = 0;
function run(source, input, target = source === 'json' || source === 'auto' ? 'yaml' : 'json') {
  return ctx.convert(input, { source, target, jsonIndent: 2, quoteAll: false });
}
function rejected(source, input, pattern) {
  const result = run(source, input);
  assert.equal(result.ok, false, JSON.stringify({ source, input, result }));
  assert.match(result.error, pattern);
  assert.equal(result.output, undefined);
  count++;
  console.log(`REJECT ${source} ${JSON.stringify(input)} => ${result.error}`);
}
for (const source of ['yaml', 'toml', 'json']) {
  const wrap = token => source === 'json' ? `{"big":${token}}` : `big${source === 'yaml' ? ':' : ' ='} ${token}`;
  for (const token of ['9007199254740993', '-9007199254740993', '9007199254740992', '9007199254740993.0', '9.007199254740993e15', '1e100']) {
    rejected(source, wrap(token), /safe range/);
  }
  for (const token of ['0', '-12', '9007199254740991', '-9007199254740991', '1.25', '1e3', '1e-3']) {
    const result = run(source, wrap(token));
    assert.equal(result.ok, true, result.error);
    const parsed = source === 'json' ? ctx.parseYaml(result.output) : JSON.parse(result.output);
    assert.equal(parsed.big, Number(token));
    count++;
  }
  const quoted = run(source, wrap('"9007199254740993"'));
  assert.equal(quoted.ok, true, quoted.error);
  assert.match(quoted.output, /9007199254740993/);
  const value = source === 'json' ? ctx.parseYaml(quoted.output) : JSON.parse(quoted.output);
  assert.equal(value.big, '9007199254740993');
  count++;
}
for (const [source, input, line, key] of [
  ['yaml', 'a: 1\na: 2', 2, 'a'],
  ['yaml', 'a: 1\n"a": 2', 2, 'a'],
  ['yaml', 'outer:\n  a: 1\n  a: 2', 3, 'a'],
  ['yaml', '- a: 1\n  a: 2', 2, 'a'],
  ['yaml', '{a: 1, a: 2}', 1, 'a'],
  ['yaml', 'outer: {a: 1,\n a: 2}', 2, 'a'],
  ['yaml', 'outer: {a: 1,\n # comment\n\n a: 2}', 4, 'a'],
  ['yaml', '__proto__: 1\n__proto__: 2', 2, '__proto__'],
  ['toml', 'a = 1\na = 2', 2, 'a'],
  ['toml', 'a.b = 1\na.b = 2', 2, 'b'],
  ['toml', 'x = {a = 1, a = 2}', 1, 'a'],
  ['toml', '[x]\na = 1\na = 2', 3, 'a']
]) rejected(source, input, new RegExp(`Line ${line}: Duplicate key '${key}'`));
for (const [source, tokens] of [['yaml', ['0x2a','0o52']], ['toml',['0x2a','0o52','0b101010','4_2']]]) {
  for (const token of tokens) {
    assert.equal(JSON.parse(run(source, `n${source === 'yaml' ? ':' : ' ='} ${token}`).output).n,42);
    count++;
  }
  for (const token of ['0x20000000000001','0o400000000000000001']) rejected(source, `n${source === 'yaml' ? ':' : ' ='} ${token}`, /safe range/);
}
for (const input of ['x: [hello\n world]', 'x: ["hello\n world"]', "x: ['hello\n world']"]) {
  assert.deepEqual(JSON.parse(run('yaml', input).output), {x:['hello world']});
  count++;
}
const expected = { name: 'Ada', age: 36, skills: ['math', 'code'], active: true, ratio: 1.25, left: {a:1}, right: {a:2} };
const documents = {
  json: JSON.stringify(expected),
  yaml: 'name: Ada\nage: 36\nskills: [math, code]\nactive: true\nratio: 1.25\nleft: {a: 1}\nright:\n  a: 2',
  toml: 'name = "Ada"\nage = 36\nskills = ["math", "code"]\nactive = true\nratio = 1.25\n[left]\na = 1\n[right]\na = 2'
};
for (const source of Object.keys(documents)) for (const target of Object.keys(documents)) {
  if (source === target) continue;
  for (const selected of [source, 'auto']) {
    const result = run(selected, documents[source], target);
    assert.equal(result.ok, true, result.error);
    const parser = {json:ctx.parseJson,yaml:ctx.parseYaml,toml:ctx.parseToml}[target];
    assert.deepEqual(JSON.parse(JSON.stringify(parser(result.output))), expected);
    count++;
  }
}
rejected('json', '{\n  \"big\": 9007199254740993\n}', /Line 2:.*safe range/);
rejected('auto', '{"big":9007199254740993}', /safe range/);
// JSON duplicate behavior is observed but unchanged by T11's YAML/TOML duplicate requirement.
assert.equal(ctx.parseJson('{"a":1,"a":2}').a, 2);
count++;
console.log(`PASS: ${count} T11 checks (all six conversion directions, explicit and auto source).`);

