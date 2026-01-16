import { db } from '@/database';
import { Message } from '@/database/models/message.model';
import { Elysia, t } from 'elysia';

export const runtime = 'nodejs';

export const app = new Elysia({ prefix: '/user' }).ws('/chat', {
  body: t.Object({
    text: t.String(),
    userId: t.String(),
  }),
  response: t.Object({
    id: t.String(),
    text: t.String(),
    userId: t.String(),
    type: t.String(),
  }),
  open(ws) {
    ws.subscribe('general-chat');

    console.log('[WS] : user connected to general chat.');
  },
  message(ws, data) {
    console.log('[MESSAGE] - send.');
    console.log(data);
    const { text, userId } = data;

    const result = db.connection
      .query(
        'INSERT INTO messages (userId, message) VALUES ($userId, $message) RETURNING id, createdAt'
      )
      .as(Message)
      .get();

    ws.publish('general-chat', {
      id: result ? result.id : '',
      text,
      userId,
      type: 'new_message',
    });
  },
});

export const GET = app.fetch;
export const POST = app.fetch;
