/* eslint-disable security/detect-non-literal-fs-filename */
import { writeFile as fsWriteFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

import { canAccess, isRecord } from '#/utils.ts';

/**
 * Writes content to a file, creating directories if needed
 * @param filePath - Full path to the file including filename
 * @param content - String or serializable object/array to write
 * @param encoding - File encoding (default: 'utf-8')
 * @example
 * ```typescript
 * await writeFile('dist/app.js', 'console.log("hello")');
 * await writeFile('src/components/Button.tsx', componentCode);
 * ```
 */
export const writeFile = async (
  filePath: string,
  content: string,
  encoding: BufferEncoding = 'utf8',
): Promise<void> => {
  const dir = path.dirname(filePath);
  if (!(await canAccess(dir))) {
    await mkdir(dir, { recursive: true });
  }

  const serialized =
    isRecord(content) || Array.isArray(content)
      ? JSON.stringify(content, null, 2)
      : String(content);

  await fsWriteFile(filePath, serialized, encoding);
};
