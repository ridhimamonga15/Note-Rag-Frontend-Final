import { useState, useRef, useEffect } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { ChatMessage, Message } from './ChatMessage';
import { Button } from '../ui/Button';

interface ChatInterfaceProps {
  videoId: string | null;
  onSendMessage: (message: string) => Promise<void>;
  isLoading?: boolean;
}

export function ChatInterface({ videoId, onSendMessage, isLoading }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim() || !videoId || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    try {
      await onSendMessage(input.trim());
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const addAssistantMessage = (content: string) => {
    const assistantMessage: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, assistantMessage]);
  };

  useEffect(() => {
    (window as any).addAssistantMessage = addAssistantMessage;
    return () => {
      delete (window as any).addAssistantMessage;
    };
  }, []);

  if (!videoId) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center space-y-3 max-w-md px-6">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
            <Send size={28} className="text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">
            No video loaded
          </h3>
          <p className="text-gray-600">
            Paste a YouTube URL above to start asking questions about the video content.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center space-y-3 max-w-md px-6">
              <h3 className="text-xl font-semibold text-gray-900">
                Ready to chat
              </h3>
              <p className="text-gray-600">
                Ask anything about this video. I'll provide answers with exact timestamps and sources.
              </p>
              <div className="pt-4 space-y-2">
                <p className="text-sm text-gray-500">Try asking:</p>
                <div className="space-y-1.5">
                  <button className="text-sm text-blue-600 hover:text-blue-700 block mx-auto">
                    "What are the main points covered?"
                  </button>
                  <button className="text-sm text-blue-600 hover:text-blue-700 block mx-auto">
                    "Summarize the key takeaways"
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {messages.map(message => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center bg-blue-100">
                  <Loader2 size={18} className="text-blue-600 animate-spin" />
                </div>
                <div className="flex-1">
                  <div className="rounded-2xl px-4 py-3 bg-white border border-gray-200 max-w-[85%]">
                    <p className="text-sm text-gray-500">Thinking...</p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-gray-200 p-4 bg-white">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about this video..."
            disabled={isLoading}
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all disabled:bg-gray-50"
          />
          <Button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-6"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <Send size={20} />
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
