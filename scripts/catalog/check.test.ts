import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { checkModel } from './check.ts';

// A fake Ollama whose /api/ps lists the model without a size first, then with it.
let server: Server;
let base = '';
let psCalls = 0;
beforeAll(async () => {
  server = createServer((req, res) => {
    req.resume();
    req.on('end', () => {
      res.setHeader('content-type', 'application/json');
      if (req.url === '/api/tags') {
        res.end(JSON.stringify({ models: [{ name: 'qwen4:latest' }] }));
      } else if (req.url === '/api/chat') {
        res.end(JSON.stringify({ message: { role: 'assistant', content: 'OK' } }));
      } else if (req.url === '/api/ps') {
        psCalls++;
        const size = psCalls === 1 ? undefined : psCalls === 2 ? 1e9 : 25_705_525_608;
        res.end(
          JSON.stringify({ models: [{ name: 'qwen4:latest', model: 'qwen4:latest', size }] }),
        );
      } else {
        res.statusCode = 404;
        res.end('{}');
      }
    });
  });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${String((server.address() as AddressInfo).port)}`;
});
afterAll(async () => {
  await new Promise<void>((r) =>
    server.close(() => {
      r();
    }),
  );
});

describe('checkModel', () => {
  it('keeps the largest of several memory readings', async () => {
    const r = await checkModel('qwen4:latest', {
      ollama: base,
      claimsTools: false,
      claimsVision: false,
      psIntervalMs: 1,
    });
    expect(r.ok).toBe(true);
    expect(r.memoryGiB).toBe(23.9);
    expect(psCalls).toBe(5);
  });
});
