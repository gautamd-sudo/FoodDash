import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseGuards } from '@nestjs/common';
import { WsJwtGuard } from '../../common/guards/ws-jwt.guard';

@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/support',
})
export class SupportGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    // Optionally check token here or wait for explicit join event
  }

  handleDisconnect(client: Socket) {
    // Cleanup
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('joinTicket')
  handleJoinTicket(client: Socket, ticketId: string) {
    client.join(`ticket_${ticketId}`);
  }

  @UseGuards(WsJwtGuard)
  @SubscribeMessage('leaveTicket')
  handleLeaveTicket(client: Socket, ticketId: string) {
    client.leave(`ticket_${ticketId}`);
  }

  emitNewMessage(ticketId: string, message: any) {
    this.server.to(`ticket_${ticketId}`).emit('newMessage', message);
  }

  emitTicketUpdate(ticketId: string, update: any) {
    this.server.to(`ticket_${ticketId}`).emit('ticketUpdated', update);
  }
}
