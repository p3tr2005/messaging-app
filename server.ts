import { Elysia, t } from 'elysia';
import { cors } from '@elysiajs/cors';
import { db } from './src/database';
import { Message } from './src/database/models/message.model';

export const app = new Elysia()
  .use(cors())
  .group('/user', (app) =>
    app.ws('/chat', {
      body: t.Object({
        id: t.String(),
        text: t.String(),
        userId: t.String(),
        userName: t.String(), // Data ini dikirim dari client
        createdAt: t.String(), // TAMBAHKAN INI
      }),
      response: t.Object({
        id: t.String(),
        text: t.String(),
        userId: t.String(),
        userName: t.String(), // Wajib ada di sini
      }),
      open(ws) {
        ws.subscribe('general-chat');
        console.log('[WS] : user connected to general chat.');
      },
      message(ws, data) {
        console.log('[MESSAGE] - processing', data);
        const { text, userId, userName } = data;

        try {
          const result = db.connection
            .query(
              'INSERT INTO messages (userId, message) VALUES ($userId, $message) RETURNING id, createdAt'
            )
            .as(Message)
            .get({
              userId: userId,
              message: text,
            });

          // PASTI KAN OBJEK INI SESUAI DENGAN t.Object(response) di atas
          const payload = {
            id: result ? String(result.id) : crypto.randomUUID(),
            text,
            userId,
            userName, // Sekarang sudah disertakan
          };

          // Broadcast ke user lain
          ws.publish('general-chat', payload);

          // Kirim balik ke pengirim
          ws.send(payload);
        } catch (error) {
          console.error('[DB ERROR] :', error);
        }
      },
    })
  )
  .listen(3001);

console.log(`🚀 Chat Server running at http://${app.server?.hostname}:${app.server?.port}`);

export type App = typeof app;
