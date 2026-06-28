import type { EndpointResponse } from '@shared/types/types.ts';

export type User = {
  id: string;
  username: string;
  password_hash: string;
  password_salt: string;
};

export type UserTuple = [
  User['id'],
  User['username'],
  User['password_hash'],
  User['password_salt'],
];
export const UserFields = [
  'id',
  'username',
  'password_hash',
  'password_salt',
] as const;

export type UserCreateRequestBody = {
  username: string;
  password: string;
};

export type UserCreateResponseBody = EndpointResponse;
