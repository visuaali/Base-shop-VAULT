'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Navbar from 'src/components/Navbar';
import { Banner } from 'src/components/Banner';
import type { ChatMessage } from 'src/types';

const SUGGESTIONS = [
  'I need a statement piece for a gallery opening',
  'How do I style an Off-White hoodie for winter?',
  'What are the best Gucci pieces for a capsule wardrobe?',
  'Show me luxury pieces under $500',
];

function MessageBubble({ msg }: { msg: ChatMessage }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[75%] rounded-sm px-4 py-3 font-body text-sm leading-relaxed ${
          isUser
            ? 'bg-vault-gold/10 text-vault-cream border border-vault-gold/20'
            : 'bg-vault-charcoal text-vault-cream/90 border border-vault-gray'
        }`}
      >
        {!isUser && (
          <span className="mb-1 block text-[10px] tracking-wider text-vault-gold uppercase">
            VAULT Stylist
          </span>
        )}
        <p style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</p>
      </div>
    </div>
  );
}

export default function StylistPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        "Welcome to VAULT's AI Style Consultant. I'm your personal stylist, here to help you navigate our collection of authenticated luxury pieces. Whether you're looking for a specific brand, building a wardrobe, or need outfit inspiration — I'm here. What are you looking for today?",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isLoading) return;

      const userMsg: ChatMessage = { role: 'user', content: text.trim() };
      const newMessages = [...messages, userMsg];
      setMessages(newMessages);
      setInput('');
      setIsLoading(true);

      const assistantMsg: ChatMessage = { role: 'assistant', content: '' };
      setMessages((prev) => [...prev, assistantMsg]);

      try {
        const res = await fetch('/api/style-helper', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: newMessages }),
        });

        if (!res.ok || !res.body) {
          throw new Error('Failed to get response');
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          setMessages((prev) => {
            const updated = [...prev];
            const last = updated[updated.length - 1];
            if (last.role === 'assistant') {
              updated[updated.length - 1] = {
                ...last,
                content: last.content + chunk,
              };
            }
            return updated;
          });
        }
      } catch {
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: 'assistant',
            content:
              'I apologize — I seem to be unavailable at the moment. Please ensure the ANTHROPIC_API_KEY is configured and try again.',
          };
          return updated;
        });
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage(input);
      }
    },
    [input, sendMessage],
  );

  return (
    <div className="flex min-h-screen flex-col bg-vault-black font-body">
      <Navbar />
      <Banner />
      <main className="flex flex-1 flex-col pt-24">
        <div className="border-vault-gray border-b px-4 py-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <p className="font-body text-[10px] tracking-[0.3em] text-vault-gold uppercase">
              Powered by Claude
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold text-vault-cream">
              AI Style Consultant
            </h1>
            <p className="mt-1 text-sm text-vault-muted">
              Your personal luxury fashion stylist — ask about pieces, styling,
              and outfit advice.
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col">
          <div className="flex-1 overflow-y-auto px-4 py-6 lg:px-8">
            <div className="mx-auto flex max-w-3xl flex-col gap-4">
              {messages.map((msg, i) => (
                <MessageBubble key={`${msg.role}-${i}`} msg={msg} />
              ))}
              {isLoading && messages[messages.length - 1]?.content === '' && (
                <div className="flex justify-start">
                  <div className="rounded-sm border border-vault-gray bg-vault-charcoal px-4 py-3">
                    <span className="flex gap-1 text-vault-muted">
                      <span className="animate-bounce">·</span>
                      <span className="animate-bounce [animation-delay:0.1s]">·</span>
                      <span className="animate-bounce [animation-delay:0.2s]">·</span>
                    </span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          </div>

          {messages.length === 1 && (
            <div className="px-4 pb-4 lg:px-8">
              <div className="mx-auto max-w-3xl">
                <p className="mb-2 text-[10px] tracking-wider text-vault-muted uppercase">
                  Suggestions
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => sendMessage(s)}
                      className="rounded-sm border border-vault-gray px-3 py-2 font-body text-xs text-vault-cream/60 transition-colors hover:border-vault-gold/30 hover:text-vault-cream"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="border-vault-gray border-t px-4 py-4 lg:px-8">
            <div className="mx-auto flex max-w-3xl gap-3">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about styling, brands, or outfit ideas..."
                rows={1}
                className="flex-1 resize-none border border-vault-gray bg-vault-charcoal px-4 py-3 font-body text-sm text-vault-cream placeholder-vault-muted outline-none transition-colors focus:border-vault-gold/50"
              />
              <button
                type="button"
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isLoading}
                className="bg-vault-gold px-5 py-3 font-body text-xs font-semibold tracking-wider text-vault-black uppercase transition-colors hover:bg-vault-gold-light disabled:cursor-not-allowed disabled:opacity-40"
              >
                Send
              </button>
            </div>
            <p className="mx-auto mt-2 max-w-3xl text-[10px] text-vault-muted">
              Press Enter to send · Shift+Enter for new line
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
