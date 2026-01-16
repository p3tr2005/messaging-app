// import 'server-only';
import { Database } from 'bun:sqlite';

export class Message {
  public id!: string;
  public userId!: string;
  public message!: string;
  public createdAt!: string;

  public static up(connection: Database) {
    const statement = `
      CREATE TABLE IF NOT EXISTS messages (
        id VARCHAR(255) NOT NULL PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
        userId VARCHAR(255) NOT NULL,
        message VARCHAR(255) NOT NULL,
        createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

        CONSTRAINT fk_messages_users 
          FOREIGN KEY (userId)
          REFERENCES users(id)
          ON DELETE CASCADE
      );
    `;

    connection.run(statement);
  }

  public static down(connection: Database) {
    const statement = `
      DROP TABLE IF EXISTS messages;
    `;

    connection.run(statement);
  }
}
