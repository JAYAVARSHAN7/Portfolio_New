import test from 'node:test';
import assert from 'node:assert/strict';
import { POST } from '../api/portfolio-guide.js';

const originalKey = process.env.OPENAI_API_KEY;
const originalModel = process.env.OPENAI_MODEL;
const originalFetch = globalThis.fetch;

function request(body, raw = false) {
  return new Request('http://localhost/api/portfolio-guide', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: raw ? body : JSON.stringify(body),
  });
}

test.after(() => {
  if (originalKey === undefined) delete process.env.OPENAI_API_KEY;
  else process.env.OPENAI_API_KEY = originalKey;
  if (originalModel === undefined) delete process.env.OPENAI_MODEL;
  else process.env.OPENAI_MODEL = originalModel;
  globalThis.fetch = originalFetch;
});

test('guide fails closed when server credentials are absent', async () => {
  delete process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_MODEL;
  const response = await POST(request({ question: 'hello' }));
  assert.equal(response.status, 503);
});

test('guide rejects malformed, empty, and oversized requests', async () => {
  process.env.OPENAI_API_KEY = 'test-key';
  process.env.OPENAI_MODEL = 'test-model';
  assert.equal((await POST(request('{', true))).status, 400);
  assert.equal((await POST(request({ question: '   ' }))).status, 400);
  assert.equal((await POST(request({ question: 'x'.repeat(601) }))).status, 400);
  assert.equal((await POST(request('x'.repeat(16_001), true))).status, 413);
});

test('guide uses a mocked upstream and sanitizes unknown destinations', async () => {
  process.env.OPENAI_API_KEY = 'test-key';
  process.env.OPENAI_MODEL = 'test-model';
  globalThis.fetch = async () => new Response(JSON.stringify({
    output: [{ content: [{ type: 'output_text', text: JSON.stringify({ text: 'A safe answer.', destination: 'https://evil.example' }) }] }],
  }), { status: 200, headers: { 'content-type': 'application/json' } });
  const response = await POST(request({ question: 'Tell me about projects' }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { text: 'A safe answer.', to: null, label: null });
});

test('guide returns a safe service error when the upstream fails', async () => {
  process.env.OPENAI_API_KEY = 'test-key';
  process.env.OPENAI_MODEL = 'test-model';
  globalThis.fetch = async () => new Response('{}', { status: 503 });
  assert.equal((await POST(request({ question: 'Tell me about projects' }))).status, 502);
});
