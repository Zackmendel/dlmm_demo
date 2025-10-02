import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { FiSend as Send, FiRefreshCw as RefreshCw, FiUser as User, FiCpu as Cpu } from 'react-icons/fi';

interface AICopilotChatProps {
  portfolio: any; // The structured portfolio JSON
  onSendMessage: (message: string) => void;
  messages: { role: 'user' | 'assistant'; content: string }[];
  loading: boolean;
}

export function AICopilotChat({
  portfolio,
  onSendMessage,
  messages,
  loading,
}: AICopilotChatProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <Card className="min-h-[200px] max-h-[calc(100vh-100px)] flex flex-col-reverse">
      <CardFooter className="pt-4 flex items-center gap-2">
        <Input
          placeholder="Ask a question about your portfolio..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 text-sm sm:text-base"
          disabled={loading}
        />
        <Button onClick={handleSend} disabled={!input.trim() || loading} className="px-3 py-2 sm:px-4 sm:py-2">
          <Send className="h-4 w-4 sm:h-5 sm:w-5" />
          <span className="sr-only sm:not-sr-only ml-1">Send</span>
        </Button>
      </CardFooter>
      <CardContent ref={messagesEndRef} className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50 rounded-md mx-4 text-sm sm:text-base">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 italic py-8">
            Ask the AI about your portfolio for insights and recommendations.
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] sm:max-w-[70%] p-3 rounded-lg shadow-md ${msg.role === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-800'
                }`}
              >
                <div className="flex items-center text-xs sm:text-sm mb-1">
                  {msg.role === 'user' ? (
                    <User className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                  ) : (
                    <Cpu className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                  )}
                  <strong className="capitalize">{msg.role}:</strong>
                </div>
                <p className="text-xs sm:text-sm">{msg.content}</p>
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="flex justify-start">
            <div className="max-w-[80%] sm:max-w-[70%] p-3 rounded-lg shadow-md bg-gray-200 text-gray-800 flex items-center">
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              <p className="text-sm italic">AI is thinking...</p>
            </div>
          </div>
        )}
      </CardContent>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
          <Cpu className="h-5 w-5 sm:h-6 sm:w-6" /> AI Copilot
        </CardTitle>
      </CardHeader>
    </Card>
  );
}
