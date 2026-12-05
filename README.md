# @dephub/write 📝

> Lightweight file writing utility with automatic directory creation and object serialization.

[![NPM version](https://img.shields.io/npm/v/@dephub/write.svg?style=flat)](https://npmjs.org/package/@dephub/write)
[![ESM-only](https://img.shields.io/badge/ESM-only-brightgreen?style=flat)](https://nodejs.org/)

## Features ✨

- 📁 Automatically creates missing parent directories recursively before writing
- 🧾 Automatically formats plain objects and arrays as pretty-printed JSON (`2` spaces)
- 🔤 Supports custom file encodings (defaults to `'utf8'`)
- 📦 Zero runtime dependencies — built directly on native `node:fs/promises`
- 🔷 Full TypeScript support with named and default ESM exports

---

## Installation 📦

- npm: `npm install @dephub/write`
- pnpm: `pnpm add @dephub/write`
- yarn: `yarn add @dephub/write`
- bun: `bun add @dephub/write`

---

## Usage 🎯

### API 🧩

```ts
import { writeFile } from '@dephub/write';

// Write plain text or code (creates 'dist/' automatically if it doesn't exist)
await writeFile('dist/app.js', 'console.log("hello");');

// Write with a custom encoding
await writeFile('logs/output.txt', 'custom encoded text', 'utf8');
```

### Available exports

| Category | Functions               |
| -------- | ----------------------- |
| **Core** | `writeFile` (`default`) |

---

## License 📄

MIT License – see [LICENSE](LICENSE) for details.

**Author:** Estarlin R ([estarlincito.com](https://estarlincito.com))
