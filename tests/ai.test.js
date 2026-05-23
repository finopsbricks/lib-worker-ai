import { jest } from '@jest/globals';

// Mock fetch before importing module
global.fetch = jest.fn();

const { createModel, extractJsonFromText, renderPrompt, generateStructured } = await import('../src/ai.js');

describe('extractJsonFromText', () => {
  test('parses raw JSON object', () => {
    expect(extractJsonFromText('{"a":1}')).toEqual({ a: 1 });
  });

  test('parses raw JSON array', () => {
    expect(extractJsonFromText('[1,2,3]')).toEqual([1, 2, 3]);
  });

  test('extracts from markdown code fences', () => {
    const text = 'Here is the result:\n```json\n{"name":"test"}\n```\nDone.';
    expect(extractJsonFromText(text)).toEqual({ name: 'test' });
  });

  test('extracts from unfenced text with leading content', () => {
    const text = 'The answer is: {"value": 42}';
    expect(extractJsonFromText(text)).toEqual({ value: 42 });
  });

  test('throws when no JSON found', () => {
    expect(() => extractJsonFromText('no json here')).toThrow('No valid JSON found');
  });
});

describe('renderPrompt', () => {
  test('renders template with JSON schema', async () => {
    const { z } = await import('zod');
    const schema = z.object({ name: z.string() });
    const template = 'Extract: <%- json_schema %>';
    const result = renderPrompt(template, schema);
    expect(result).toContain('"type"');
    expect(result).toContain('name');
  });

  test('passes extra vars to template', async () => {
    const { z } = await import('zod');
    const schema = z.object({});
    const result = renderPrompt('Hello <%= who %>', schema, { who: 'world' });
    expect(result).toBe('Hello world');
  });
});

describe('createModel', () => {
  test('throws without OPENROUTER_API_KEY', () => {
    delete process.env.OPENROUTER_API_KEY;
    expect(() => createModel()).toThrow('OPENROUTER_API_KEY');
  });

  test('creates model with API key set', () => {
    process.env.OPENROUTER_API_KEY = 'test-key';
    const model = createModel();
    expect(model).toBeDefined();
    delete process.env.OPENROUTER_API_KEY;
  });
});

describe('generateStructured', () => {
  test('throws on missing system prompt', async () => {
    await expect(generateStructured({ user: 'x', schema: {} }))
      .rejects.toThrow('system prompt is required');
  });

  test('throws on missing user prompt', async () => {
    await expect(generateStructured({ system: 'x', schema: {} }))
      .rejects.toThrow('user prompt is required');
  });

  test('throws on missing schema', async () => {
    await expect(generateStructured({ system: 'x', user: 'x' }))
      .rejects.toThrow('schema is required');
  });
});
