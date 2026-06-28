import type { Handler } from 'http-server';

import { guard, log, LOG_TYPE } from '@shared/utils.ts';
import { reload_clients } from '@server/server.ts';

export const handler: Handler = ({ respond }) => {
  let ctrl: ReadableStreamDefaultController | null = null;
  const stream = new ReadableStream({
    start: (controller) => {
      ctrl = controller;
      reload_clients.add(ctrl);
    },
    cancel: () => {
      if (ctrl) reload_clients.delete(ctrl);
    },
  });

  guard(
    () =>
      respond({
        body: stream,
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          Connection: 'keep-alive',
        },
        status: 200,
      }),
    (err) => {
      log(
        LOG_TYPE.ERROR,
        `Failed to respond to /reload: ${(err as Error).message}`,
      );
      if (ctrl) reload_clients.delete(ctrl);
    },
  );
};
