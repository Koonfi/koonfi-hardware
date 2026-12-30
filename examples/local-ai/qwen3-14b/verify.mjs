import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const db = JSON.parse(read('qwen3-14b.json'));
const html = read('vram.html');
assert.deepEqual(JSON.parse(html.match(/<script type="application\/json" id="source">([\s\S]*?)<\/script>/)[1]), db);
const [header, ...lines] = read('qwen3-14b.csv').trimEnd().split(/\r?\n/);
assert.equal(header, 'checked;source;gpu;ram_gb;model;context_k;quantization;usable_gpu_gb;estimated_gb;fits;data_date;calculator_pl;calculator_en');
assert.equal(lines.length, 8);
assert.equal(db.results.length, 4);
const seen = new Set();
for (const {input: i, output: o, calculator_pl: pl, calculator_en: en} of db.results) {
  const size = Number(/^RTX 5060 Ti (8|16) GB$/.exec(i.gpu)[1]);
  assert([4,32].includes(i.context_k));
  assert.equal(i.ram_gb, 32);
  assert.equal(i.model, 'Qwen3 14B');
  assert.equal(o.gpu, 'GeForce ' + i.gpu);
  assert.equal(o.usable_gpu_memory_gb, Number((size * 2 ** 30 * 0.95 / 1e9).toFixed(2)));
  for (const [link, host] of [[pl,'koonfi.pl'],[en,'koonfi.eu']]) {
    const url = new URL(link);
    assert.equal(url.origin, 'https://' + host);
    assert.equal(Number(url.searchParams.get('v')), size);
    assert.equal(Number(url.searchParams.get('r')), i.ram_gb);
    assert.equal(Number(url.searchParams.get('ctx')), i.context_k);
    assert.equal(url.searchParams.get('model'), 'qwen3-14b');
  }
  assert.equal(o.quantizations.length, 2);
  for (const q of o.quantizations) {
    assert(['Q5_K_M', 'Q4_K_M'].includes(q.quantization));
    assert(Number.isFinite(q.memory_needed_gb) && q.memory_needed_gb > 0);
    assert.equal(q.fits, q.memory_needed_gb <= o.usable_gpu_memory_gb);
    seen.add([size, i.context_k, q.quantization].join('/'));
    const row = [db.checked, db.tool, i.gpu, i.ram_gb, i.model, i.context_k, q.quantization, o.usable_gpu_memory_gb, q.memory_needed_gb, q.fits, o.data_date, ...[pl, en].map(link => link + '&q=' + q.quantization.slice(0, 2).toLowerCase())];
    assert(lines.includes(row.join(';')));
  }
}
assert.equal(seen.size, 8);
console.log('OK · 8/8 combinations consistent across HTML, JSON and CSV');
