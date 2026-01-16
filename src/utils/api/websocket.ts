const socket = new WebSocket('http://localhost:3000/user/chat');

export function sendMessage(message: string, userId: string) {
  const payload = {
    text: message,
    userId,
  };

  socket.send(JSON.stringify(payload));
}
