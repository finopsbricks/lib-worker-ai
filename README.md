# @fob/lib-worker-ai

LLM structured generation for FinOpsBricks workers. Wraps the Vercel AI SDK against OpenRouter and validates output against Zod schemas.

## Install

```bash
npm install @fob/lib-worker-ai@file:../../lib/lib-worker-ai
```

## Env Vars

| Variable | Required | Purpose |
|---|---|---|
| `OPENROUTER_API_KEY` | Yes | OpenRouter API key |

## Exports

| Function | Description |
|---|---|
| `generateStructured({ system, user, schema, model? })` | Call an LLM with system+user prompts; validate output against a Zod schema. Returns `{ data, usage }` |
| `extractDocument(text, schema, options)` | High-level: render a prompt template and extract structured data from text |
| `createModel(model_id?)` | Create an OpenRouter model instance (default: `google/gemini-2.0-flash-001`) |
| `renderPrompt(template, vars)` | Render an EJS prompt template, injecting `json_schema` and additional vars |
| `extractJsonFromText(text)` | Extract the first valid JSON object/array from raw LLM response text |

Re-exports from the `ai` SDK: `generateText`, `Output`, `tool`.

## Usage

### Extract structured data from a document

```javascript
import { extractDocument } from '@fob/lib-worker-ai';
import { z } from 'zod';

const schema = z.object({
  vendor_name: z.string(),
  invoice_number: z.string(),
  total_amount: z.number(),
});

const { data, usage } = await extractDocument(text_content, schema, {
  document_type: 'invoice',
  prompt_template: prompt_md,  // EJS template string
});
```

### Generate structured output with custom prompts

```javascript
import { generateStructured } from '@fob/lib-worker-ai';
import { z } from 'zod';

const { data } = await generateStructured({
  system: 'You are a billing analyst.',
  user: `Classify the billing model: ${description}`,
  schema: z.object({
    classification: z.enum(['fixed', 'slab', 'usage_based']),
    confidence: z.number(),
  }),
});
```

## See Also

- FDE Handbook → `step-patterns/capabilities/` for LLM-step usage patterns
