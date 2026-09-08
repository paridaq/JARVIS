import React, { useState } from 'react';

interface Message {
  id: number;
  text: string;
  sender: 'system' | 'user';
}

function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Hello! How can I assist you today?', sender: 'system' }
  ]);
  const [input, setInput] = useState('');

  // const anlyzeMessage =async()=>{
  //    const

  // }

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        text: input,
        sender: 'user'
      };
      setMessages([...messages, newMessage]);
      setInput('');

      // Simulate system response
      setTimeout(() => {
        const systemResponse: Message = {
          id: messages.length + 2,
          text: 'Thank you for your message. I\'m processing your request.',
          sender: 'system'
        };
        setMessages(prev => [...prev, systemResponse]);
      }, 1000);
    }
  };

  return (
    <div style={styles.chatContainer}>
      <div style={styles.chatHeader}>
        <h3>Chat Assistant</h3>
        <h2>hello! How can I assist  you  today??</h2>
      </div>
      <div style={styles.messagesContainer}>
        {messages.map(message => (
          <div
            key={message.id}
            style={{
              ...styles.message,
              ...(message.sender === 'user' ? styles.userMessage : styles.systemMessage)
            }}
          >
            {message.text}
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} style={styles.inputForm}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          style={styles.input}
        />
        <button type="submit" style={styles.sendButton}>Send</button>
      </form>
    </div>
  );
}

const styles = {
  chatContainer: {
    position: 'fixed' as const,
    left: 0,
    top: '60px', // Below navbar
    width: '25vw',
    height: 'calc(100vh - 60px)',
    backgroundColor: '#f8f9fa',
    borderRight: '1px solid #e0e0e0',
    display: 'flex',
    flexDirection: 'column' as const,
    zIndex: 1000,
  },
  chatHeader: {
    padding: '15px',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e0e0e0',
    fontSize: '16px',
    fontWeight: 'bold',
  },
  messagesContainer: {
    flex: 1,
    padding: '15px',
    overflowY: 'auto' as const,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
  },
  message: {
    maxWidth: '80%',
    padding: '10px 15px',
    borderRadius: '18px',
    fontSize: '14px',
    lineHeight: '1.4',
  },
  systemMessage: {
    backgroundColor: '#e3f2fd',
    color: '#1565c0',
    alignSelf: 'flex-start',
  },
  userMessage: {
    backgroundColor: '#1976d2',
    color: '#ffffff',
    alignSelf: 'flex-end',
  },
  inputForm: {
    display: 'flex',
    padding: '15px',
    backgroundColor: '#ffffff',
    borderTop: '1px solid #e0e0e0',
  },
  input: {
    flex: 1,
    padding: '10px 15px',
    border: '1px solid #ddd',
    borderRadius: '20px',
    fontSize: '14px',
    outline: 'none',
  },
  sendButton: {
    marginLeft: '10px',
    padding: '10px 20px',
    backgroundColor: '#1976d2',
    color: '#ffffff',
    border: 'none',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default Chat;