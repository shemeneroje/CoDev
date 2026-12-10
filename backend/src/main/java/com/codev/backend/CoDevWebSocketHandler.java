package com.codev.backend;

import org.springframework.stereotype.Component;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.io.IOException;

@Component
public class CoDevWebSocketHandler extends TextWebSocketHandler {

    @Override
    public void handleTextMessage(WebSocketSession session, TextMessage message)
            throws IOException {

        String receivedMessage = message.getPayload();

        System.out.println("Received from frontend: " + receivedMessage);

        String response = "CoDev backend received: " + receivedMessage;

        session.sendMessage(new TextMessage(response));
    }
}
