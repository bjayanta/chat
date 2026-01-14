import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  }
})
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  // when client connects
  handleConnection(client: Socket) {
    console.log('Client connected:', client.id);
  }

  // when client disconnects
  handleDisconnect(client: Socket) {
    console.log('Client disconnected:', client.id);
  }

  // listen for "sendMessage" event
  @SubscribeMessage('sendMessage')
  handleMessage(
    @MessageBody() message: string,
    @ConnectedSocket() client: Socket
  ) {
    console.log('Received: ', message);

    // Send message back (Send to one client)
    // client.emit('newMessage', `Server says: ${message}`);

    // BROADCAST TO ALL CLIENTS (Send to all clients)
    this.server.emit('newMessage', {
      sender: client.id,
      text: message,
    });
  }




}
