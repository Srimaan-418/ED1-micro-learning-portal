import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

let stompClient = null;

export const connectWebSocket = (onNotification) => {
  const socket = new SockJS("http://localhost:8080/ws-live-review");
  stompClient = new Client({
    webSocketFactory: () => socket,
    reconnectDelay: 5000,
    onConnect: () => {
      stompClient.subscribe("/topic/notifications", (message) => {
        onNotification(JSON.parse(message.body));
      });
    },
  });
  stompClient.activate();
};

export const disconnectWebSocket = () => {
  if (stompClient) stompClient.deactivate();
};

export const sendMessage = (destination, body) => {
  if (stompClient && stompClient.connected) {
    stompClient.publish({ destination: `/app${destination}`, body: JSON.stringify(body) });
  }
};
