import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test("脉冲实际发生于旁路触点前，峰值遇参考探头未稳。", async () => {
  const source = new URL('./fixtures/records.json', import.meta.url);
  const records = JSON.parse(await readFile(source, 'utf8'));
  assert.ok(records.events[8].tick < records.events[7].tick);
  assert.ok(records.events[6].tick-records.events[5].tick < records.limits.refSettle);
  assert.notEqual(records.events[1].shape.length,records.events[8].shape.length);
});
