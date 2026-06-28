import { file, serve, Server } from 'http-server';
import { log, LOG_TYPE } from '@shared/utils/log.ts';
import { DB } from 'sqlite';

import { UserDatabase } from '@models/user/main.ts';

export const database = new DB('main.db');

UserDatabase.clear();
UserDatabase.setup();

import { handler as reload_handler } from '@routes/reload.ts';
import { handler as signal_reload_handler } from '@routes/signal_reload.ts';
import { handler as register_handler } from '@routes/register.ts';

const port = 8000;
const server = new Server();

export const reload_clients = new Set<ReadableStreamDefaultController>();

server.get('/', async ({ respond }) => {
  respond(await file('./public/main.html'));
});

// Server-Side refresh event
server.get('/reload', reload_handler);
server.post('/signal-reload', signal_reload_handler);

// API
server.post('/api/register', register_handler);

// Static servers
server.get('/build/*', serve('./build'));
server.get('/public/*', serve('./public'));

log(LOG_TYPE.INFO, `Listening on http://localhost:${port}`);
server.listen({ port });
