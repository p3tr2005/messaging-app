// import 'server-only';

import { env } from '@/utils/validator/env.validator';
import { Database as Db } from 'bun:sqlite';
import { User } from './models/user.model';
import { Message } from './models/message.model';

interface DatabaseImpl {
  connection: Db;
}

export class Database implements DatabaseImpl {
  public connection: Db;

  constructor() {
    this.connection = new Db(env.DB_HOST, {
      strict: true,
      safeIntegers: true,
    });

    this.init();
  }

  private init() {
    // 1. call all the models here
    User.up(this.connection);
    Message.up(this.connection);
  }
}

const globalForDb = global as unknown as { db: Database };

export const db = globalForDb.db || new Database();

if (env.NODE_ENV !== 'production') globalForDb.db = db;
