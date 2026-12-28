// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest';

const connect = vi.hoisted(() => vi.fn());
vi.mock('mongodb', () => ({ MongoClient: class { connect = connect; } }));

const post = (body: string) =>
  new Request('http://localhost/api', { method: 'POST', body, headers: { 'content-type': 'application/json' } });

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv('MONGODB_URI', 'mongodb://test');
  vi.spyOn(console, 'error').mockImplementation(() => {});
  connect.mockReset();
  const store = globalThis as { _mongoClient?: unknown; _mongoClientPromise?: unknown };
  delete store._mongoClient;
  delete store._mongoClientPromise;
});

describe('database connection', () => {
  it('tries again after a failed connection instead of failing until the next restart', async () => {
    const { default: getMongoClient } = await import('@/lib/mongodb');
    connect.mockRejectedValueOnce(new Error('network blip')).mockResolvedValueOnce('client');
    await expect(getMongoClient()).rejects.toThrow('network blip');
    await expect(getMongoClient()).resolves.toBe('client');
  });

  it('opens one connection for requests that arrive together', async () => {
    const { default: getMongoClient } = await import('@/lib/mongodb');
    connect.mockResolvedValue('client');
    await Promise.all([getMongoClient(), getMongoClient(), getMongoClient()]);
    expect(connect).toHaveBeenCalledTimes(1);
  });
});

const ROUTES = {
  feedback: () => import('@/app/api/feedback/route'),
  'submit-riddle': () => import('@/app/api/submit-riddle/route'),
  'would-you-rather': () => import('@/app/api/would-you-rather/route'),
  'would-you-rather/submit': () => import('@/app/api/would-you-rather/submit/route'),
};

describe.each(Object.entries(ROUTES))('POST /api/%s', (_route, load) => {
  it.each(['{broken', '', 'null', '[]', '"text"', '{}'])('answers 400 to a bad body: %s', async (body) => {
    const { POST } = (await load()) as { POST: (request: Request) => Promise<Response> };
    const response = await POST(post(body));
    expect(response.status).toBe(400);
    expect(connect).not.toHaveBeenCalled();
  });
});
