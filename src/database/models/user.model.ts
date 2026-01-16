// import 'server-only';

import { Database } from 'bun:sqlite';

export class User {
  public id!: string;
  public name!: string;
  public email!: string;
  public password!: string;

  public toDto() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
    };
  }

  public static up(connection: Database) {
    const statement = `
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(255) NOT NULL PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `;

    connection.run(statement);
  }

  public static down(connection: Database) {
    const statement = `
      DROP TABLE IF EXISTS users;
    `;

    connection.run(statement);
  }
}
