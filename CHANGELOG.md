# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.1] - 2026-07-13

### Fixed
- Added JSDoc param types to `generateStructured` — without them, TS's JS-inference for the destructured `{ context_label = 'LLM call' }` default narrowed the inferred parameter type to `{ context_label?: string }`, rejecting `system`/`user`/`schema`/`model_id` at any `@ts-check`'d call site.

## [0.1.0] - 2026-05-23

### Added
- `ai.js` — OpenRouter AI SDK wrapper: createModel, generateStructured, extractDocument, renderPrompt, extractJsonFromText
- Re-exports from `ai` package: generateText, Output, tool
- Extracted from `@fob/lib-worker` v0.18.0 to reduce dependency weight for non-AI workers
