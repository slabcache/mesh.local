import { User, UserFields, UserTuple } from '@models/user/model.ts';

import { database } from '@server/server.ts';
import { map_database_to_model } from '@shared/utils.ts';

export const UserDatabase = {
  setup: (): void => {
    database.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        username TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        password_salt TEXT NOT NULL
      )
    `);
  },

  create_user: (
    id: string,
    username: string,
    password_hash: string,
    password_salt: string,
  ): void => {
    database.query(
      `
      INSERT INTO users (id, username, password_hash, password_salt) VALUES (?, ?, ?, ?)
    `,
      [id, username, password_hash, password_salt],
    );
  },

  is_username_taken: (username: string): boolean => {
    const rows = database.query<UserTuple>(
      `SELECT 1 FROM users WHERE username = ?`,
      [username],
    );

    return rows.length > 0;
  },

  clear: (): void => {
    database.execute(`
      DROP TABLE IF EXISTS users
    `);
  },
};
