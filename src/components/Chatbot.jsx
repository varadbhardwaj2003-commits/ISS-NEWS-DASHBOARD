import { useState, useRef, useEffect } from 'react';

export default function Chatbot({ messages, isTyping, sendMessage, clearChat, theme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input.trim());
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        id="chat-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-[1001] w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-2xl transition-all duration-300 hover:scale-110
          ${isOpen
            ? 'bg-gradient-to-br from-red-500 to-pink-500 rotate-90'
            : 'bg-gradient-to-br from-[#00d4ff] to-[#8b5cf6]'
          }`}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? '✕' : '🤖'}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className={`chat-window fixed bottom-24 right-6 w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl overflow-hidden shadow-2xl flex flex-col transition-all duration-300
          ${theme === 'dark'
            ? 'bg-[#111827] border border-white/10'
            : 'bg-white border border-black/10'
          }`}
          style={{ height: '480px' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#00d4ff]/10 to-[#8b5cf6]/10 border-b"
            style={{ borderColor: theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#8b5cf6] flex items-center justify-center text-sm">
                🤖
              </div>
              <div>
                <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  ISS Assistant
                </p>
                <p className={`text-[10px] ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
                  Powered by Mistral AI
                </p>
              </div>
            </div>
            <button
              id="clear-chat"
              onClick={clearChat}
              className={`text-xs px-2.5 py-1 rounded-lg transition-colors
                ${theme === 'dark'
                  ? 'text-gray-400 hover:text-red-400 hover:bg-red-500/10'
                  : 'text-gray-500 hover:text-red-500 hover:bg-red-50'
                }`}
            >
              Clear
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 chat-messages">
            {messages.length === 0 && (
              <div className={`text-center py-8 ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}`}>
                <p className="text-3xl mb-2">🛰️</p>
                <p className="text-sm font-medium">Ask me about ISS data or the news!</p>
                <p className="text-xs mt-1">I can only answer based on dashboard data.</p>
              </div>
            )}

            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed
                    ${msg.role === 'user'
                      ? 'bg-gradient-to-r from-[#00d4ff] to-[#8b5cf6] text-white rounded-br-md'
                      : theme === 'dark'
                        ? 'bg-white/[0.06] text-gray-300 rounded-bl-md'
                        : 'bg-gray-100 text-gray-700 rounded-bl-md'
                    }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className={`px-4 py-3 rounded-2xl rounded-bl-md
                  ${theme === 'dark' ? 'bg-white/[0.06]' : 'bg-gray-100'}`}>
                  <div className="typing-indicator">
                    <span /><span /><span />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className={`p-3 border-t ${theme === 'dark' ? 'border-white/[0.06]' : 'border-black/[0.06]'}`}>
            <div className="flex items-center gap-2">
              <input
                id="chat-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about ISS or news..."
                disabled={isTyping}
                className={`flex-1 px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all
                  ${theme === 'dark'
                    ? 'bg-white/[0.05] text-gray-200 placeholder-gray-500 border border-white/10 focus:border-[#00d4ff]/40'
                    : 'bg-gray-50 text-gray-700 placeholder-gray-400 border border-gray-200 focus:border-indigo-400'
                  }
                  disabled:opacity-50`}
              />
              <button
                id="chat-send"
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#8b5cf6] text-white flex items-center justify-center transition-all hover:shadow-lg disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
