import { useEffect, useRef, useState } from 'react';

function App() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [connectionStatus, setConnectionStatus] = useState('Connecting...');
  
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const socket = new WebSocket('ws://localhost:8080/ws');

    socketRef.current = socket;

    socket.onopen = () => {
      setConnectionStatus('Connected');
      console.log('Connected to CoDev WebSocket!');
    };

    socket.onmessage = (event) => {
      setResponse(event.data);
    };

    socket.onerror = () => {
      setConnectionStatus('Connection error');
    };

    socket.onclose = () => {
      setConnectionStatus('Disconnected');
    };

    return () => {
      socket.close();
    };
  }, []);

  const sendMessage = () => {
    if (socketRef.current?.readyState === WebSocket.OPEN && message.trim()) {
      socketRef.current.send(message);
      setMessage('');
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial' }}>
      <h1>CoDev</h1>
      <h2>WebSocket Connection Test</h2>

      <p>
        Connection status: <strong>{connectionStatus}</strong>
      </p>

      <input
        type="text"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Enter a message..."
      />

      <button onClick={sendMessage}>
        Send Message
      </button>

      <h3>Backend response:</h3>
      <p>{response || 'No messages received yet.'}</p>
    </div>
  );
}

export default App;
