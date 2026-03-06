import React, { useState, useEffect, useContext } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Avatar,
  Stack,
  Divider,
} from '@mui/material';
import io from 'socket.io-client';
import { AuthContext } from '../services/AuthContext';

const MessagesPage = () => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() && selectedConversation) {
      socket?.emit('send_message', {
        conversationId: selectedConversation._id,
        message: newMessage,
        sender: user?.id,
      });
      setMessages([
        ...messages,
        { sender: user?.id, content: newMessage, timestamp: new Date() },
      ]);
      setNewMessage('');
    }
  };

  useEffect(() => {
    if (socket && selectedConversation) {
      socket.emit('join_conversation', selectedConversation._id);

      socket.on('receive_message', (data) => {
        setMessages((prev) => [...prev, data]);
      });

      return () => {
        socket.emit('leave_conversation', selectedConversation._id);
        socket.off('receive_message');
      };
    }
  }, [socket, selectedConversation]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 4 }}>
        Messages
      </Typography>

      <Card sx={{ height: 'calc(100vh - 200px)', display: 'flex', overflow: 'hidden' }}>
        <Box sx={{ width: '30%', borderRight: '1px solid #ddd', overflow: 'auto' }}>
          {conversations.length > 0 ? (
            conversations.map((conv) => (
              <Box
                key={conv._id}
                onClick={() => setSelectedConversation(conv)}
                sx={{
                  p: 2,
                  cursor: 'pointer',
                  backgroundColor:
                    selectedConversation?._id === conv._id ? '#f0f0f0' : 'transparent',
                  '&:hover': { backgroundColor: '#f5f5f5' },
                  borderBottom: '1px solid #eee',
                }}
              >
                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                  Conversation with {conv.participants[0]?.name}
                </Typography>
              </Box>
            ))
          ) : (
            <Typography sx={{ p: 2 }}>No conversations yet</Typography>
          )}
        </Box>

        <Box sx={{ width: '70%', display: 'flex', flexDirection: 'column' }}>
          {selectedConversation ? (
            <>
              <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                {messages.map((msg, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      mb: 2,
                      display: 'flex',
                      justifyContent: msg.sender === user?.id ? 'flex-end' : 'flex-start',
                    }}
                  >
                    <Box
                      sx={{
                        backgroundColor: msg.sender === user?.id ? '#667eea' : '#f0f0f0',
                        color: msg.sender === user?.id ? 'white' : 'black',
                        p: 2,
                        borderRadius: 2,
                        maxWidth: '70%',
                      }}
                    >
                      <Typography variant="body2">{msg.content}</Typography>
                      <Typography variant="caption" sx={{ opacity: 0.7 }}>
                        {new Date(msg.timestamp).toLocaleTimeString()}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>

              <Divider />

              <Box component="form" onSubmit={handleSendMessage} sx={{ p: 2, display: 'flex', gap: 1 }}>
                <TextField
                  fullWidth
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  size="small"
                />
                <Button variant="contained" type="submit" sx={{ backgroundColor: '#667eea' }}>
                  Send
                </Button>
              </Box>
            </>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
              <Typography>Select a conversation to start chatting</Typography>
            </Box>
          )}
        </Box>
      </Card>
    </Container>
  );
};

export default MessagesPage;
