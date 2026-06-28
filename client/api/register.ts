import type { UserCreateRequestBody } from '@models/user/main.ts';
import type { EndpointResponse } from '@shared/types/types.ts';
import { guard, validate_endpoint_result } from '@shared/utils.ts';

type RegisterResult = EndpointResponse;

export const register = async (
  username: string,
  password: string,
): Promise<RegisterResult> => {
  const body: UserCreateRequestBody = { username, password };

  const response = await guard(
    async () => {
      return await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    },
    () => null,
  );

  if (!response) {
    return { ok: false, error: 'Could not reach the server' };
  }

  const data = await guard(
    async () => {
      return await response.json() as unknown;
    },
    () => null,
  );

  if (validate_endpoint_result(data) && data.ok) {
    return { ok: true };
  }

  if (validate_endpoint_result(data) && !data.ok) {
    return {
      ok: false,
      error: data.error,
    };
  }

  if (response.ok) {
    return { ok: true };
  }

  return {
    ok: false,
    error: 'Registration failed',
  };
};
