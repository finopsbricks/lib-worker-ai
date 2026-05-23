/**
 * @fob/lib-worker-ai
 *
 * AI/LLM structured generation utilities for process engine workers.
 * Uses OpenRouter for model access and Zod schemas for output validation.
 */

export {
  createModel,
  renderPrompt,
  extractJsonFromText,
  generateStructured,
  extractDocument,
  generateText,
  Output,
  tool,
} from './ai.js';
