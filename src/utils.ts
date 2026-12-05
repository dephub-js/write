import type { PathLike } from 'node:fs';

import { access, constants } from 'node:fs/promises';

export async function canAccess(path: PathLike) {
  try {
    await access(path, constants.R_OK | constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

export function isRecord(data: unknown): data is Record<PropertyKey, unknown> {
  if (isObject(data) === false) return false;

  const ctor = data.constructor;
  if (ctor === undefined) return true;
  if (typeof ctor !== 'function') return true;

  const prot = ctor.prototype;
  if (isObject(prot) === false) return false;

  if (Object.prototype.hasOwnProperty.call(prot, 'isPrototypeOf') === false) {
    return false;
  }
  return true;
}

function isObject(data: unknown): data is object {
  return typeof data === 'object' && data !== null && !Array.isArray(data);
}
