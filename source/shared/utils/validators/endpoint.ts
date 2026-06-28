import type { EndpointResponse } from '@shared/types/types.ts';

export const validate_endpoint_result = (
  result: unknown,
): result is EndpointResponse => {
  if (typeof result !== 'object' || result === null) {
    return false;
  }

  const candidate = result as {
    ok?: unknown;
    error?: unknown;
  };

  if (candidate.ok === true) {
    return true;
  }

  if (candidate.ok === false && typeof candidate.error === 'string') {
    return true;
  }

  return false;
};
