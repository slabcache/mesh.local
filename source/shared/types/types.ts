export type EndpointResponse<T = void> =
  | {
    ok: true;
    data?: T;
  }
  | {
    ok: false;
    error: string;
  };
