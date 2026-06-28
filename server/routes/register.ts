import type { Handler } from 'http-server';

import {
  UserCreateRequestBody,
  UserCreateResponseBody,
  UserDatabase,
} from '@models/user/main.ts';

import {
  generate_hash,
  generate_ulid,
  guard,
  validate_password,
  validate_username,
} from '@shared/utils.ts';

export const handler: Handler = async ({ json, respond }) => {
  const data = await guard(
    async () => await json<UserCreateRequestBody>(),
    () => null,
  );

  if (!data) {
    const body: UserCreateResponseBody = {
      ok: false,
      error: 'Bad JSON',
    };

    return respond({
      status: 400,
      body: JSON.stringify(body),
    });
  }

  if (typeof data.username !== 'string') {
    const body: UserCreateResponseBody = {
      ok: false,
      error: 'Username must be a string',
    };

    return respond({
      status: 400,
      body: JSON.stringify(body),
    });
  }

  if (typeof data.password !== 'string') {
    const body: UserCreateResponseBody = {
      ok: false,
      error: 'Password must be a string',
    };

    return respond({
      status: 400,
      body: JSON.stringify(body),
    });
  }

  const username_validation_result = validate_username(data.username);

  if (!username_validation_result.valid) {
    const body: UserCreateResponseBody = {
      ok: false,
      error: username_validation_result.server_message ??
        'Username validation failed',
    };

    return respond({
      status: 400,
      body: JSON.stringify(body),
    });
  }

  const is_username_taken = UserDatabase.is_username_taken(
    data.username,
  );

  if (is_username_taken) {
    const body: UserCreateResponseBody = {
      ok: false,
      error: 'Username is already taken',
    };

    return respond({
      status: 409,
      body: JSON.stringify(body),
    });
  }

  const password_validation_result = validate_password(data.password);

  if (!password_validation_result.valid) {
    const body: UserCreateResponseBody = {
      ok: false,
      error: password_validation_result.server_message ??
        'Password validation failed',
    };

    return respond({
      status: 400,
      body: JSON.stringify(body),
    });
  }

  const user_id = generate_ulid();
  const { hash, salt } = await generate_hash(data.password);

  guard(
    () => {
      UserDatabase.create_user(user_id, data.username, hash, salt);
      const body: UserCreateResponseBody = { ok: true };
      respond({
        status: 201,
        body: JSON.stringify(body),
      });
    },
    () => {
      const body: UserCreateResponseBody = {
        ok: false,
        error: 'Internal server error',
      };

      respond({
        status: 500,
        body: JSON.stringify(body),
      });
    },
  );
};
