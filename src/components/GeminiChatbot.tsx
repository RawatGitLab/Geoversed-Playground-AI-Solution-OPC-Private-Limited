import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Sparkles,
  X,
  Send,
  RotateCcw,
  Square,
  AlertCircle,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  error?: boolean;
}

interface GeminiChatbotProps {
  onOpenQuote?: () => void;
}

const STARTER_PROMPTS_EN = [
  'What GIS & AI services do you offer?',
  'Tell me about the Dhargad Watershed report',
  'Do you run GIS training workshops?',
  'How can I contact you or request a quote?',
];

const STARTER_PROMPTS_HI = [
  'आप कौन सी GIS और AI सेवाएं प्रदान करते हैं?',
  'धारगाड़ वाटरशेड रिपोर्ट के बारे में बताएं',
  'क्या आप GIS प्रशिक्षण कार्यशालाएं आयोजित करते हैं?',
  'संपर्क या कोटेशन कैसे प्राप्त करें?',
];

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:' || parsed.protocol === 'tel:';
  } catch {
    return false;
  }
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch && isSafeHref(linkMatch[2])) {
        const isExternal = !linkMatch[2].startsWith('/') && !linkMatch[2].startsWith('mailto:') && !linkMatch[2].startsWith('tel:');
        nodes.push(
          <a
            key={`lnk-${keyIdx++}`}
            href={linkMatch[2]}
            target={linkMatch[2].endsWith('.pdf') || isExternal ? '_blank' : undefined}
            rel={linkMatch[2].endsWith('.pdf') || isExternal ? 'noopener noreferrer' : undefined}
            className="text-blue-600 hover:text-blue-700 underline underline-offset-2 font-medium inline-flex items-center gap-0.5 break-all"
          >
            {linkMatch[1]}
            {(linkMatch[2].endsWith('.pdf') || isExternal) && (
              <ArrowUpRight className="w-3 h-3 shrink-0 inline" />
            )}
          </a>
        );
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={`b-${keyIdx++}`} className="font-semibold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`c-${keyIdx++}`}
          className="px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-800 text-[11px] font-mono"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function FormattedMessage({ text }: { text: string }) {
  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: React.ReactNode[] = [];
  let listOrdered = false;

  const flushList = (keyBase: string) => {
    if (listItems.length === 0) return;
    if (listOrdered) {
      blocks.push(
        <ol key={`ol-${keyBase}`} className="list-decimal list-inside space-y-1 my-1.5 pl-0.5">
          {listItems}
        </ol>
      );
    } else {
      blocks.push(
        <ul key={`ul-${keyBase}`} className="list-disc list-inside space-y-1 my-1.5 pl-0.5">
          {listItems}
        </ul>
      );
    }
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    const bulletMatch = line.match(/^[-*]\s+(.+)$/);
    const orderedMatch = line.match(/^\d+\.\s+(.+)$/);

    if (bulletMatch) {
      if (listItems.length > 0 && listOrdered) flushList(`${idx}-sw`);
      listOrdered = false;
      listItems.push(
        <li key={`li-${idx}`} className="leading-relaxed">
          {renderInlineMarkdown(bulletMatch[1])}
        </li>
      );
    } else if (orderedMatch) {
      if (listItems.length > 0 && !listOrdered) flushList(`${idx}-sw`);
      listOrdered = true;
      listItems.push(
        <li key={`li-${idx}`} className="leading-relaxed">
          {renderInlineMarkdown(orderedMatch[1])}
        </li>
      );
    } else {
      flushList(`${idx}`);
      if (line.length === 0) {
        return;
      }
      const headingMatch = line.match(/^#{1,3}\s+(.+)$/);
      if (headingMatch) {
        blocks.push(
          <p key={`h-${idx}`} className="font-semibold text-slate-900 mt-2 mb-1">
            {renderInlineMarkdown(headingMatch[1])}
          </p>
        );
      } else {
        blocks.push(
          <p key={`p-${idx}`} className="leading-relaxed my-1">
            {renderInlineMarkdown(line)}
          </p>
        );
      }
    }
  });

  flushList('end');
  return <div className="space-y-0.5 text-[12.5px] text-slate-700 break-words">{blocks}</div>;
}

export const GeminiChatbot: React.FC<GeminiChatbotProps> = ({ onOpenQuote }) => {
  const { language, isHindi } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const starterPrompts = isHindi ? STARTER_PROMPTS_HI : STARTER_PROMPTS_EN;

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, messages, scrollToBottom]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const stopStreaming = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
  };

  const handleClear = () => {
    stopStreaming();
    setMessages([]);
    setLastFailedPrompt(null);
    setInput('');
    inputRef.current?.focus();
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) return;

    setLastFailedPrompt(null);
    setInput('');

    const priorHistory = messages
      .filter((m) => !m.error && m.text.trim().length > 0)
      .slice(-16)
      .map((m) => ({ role: m.role, text: m.text }));

    const userMsgId = `u-${Date.now()}`;
    const assistantMsgId = `a-${Date.now() + 1}`;

    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: 'user', text: trimmed },
      { id: assistantMsgId, role: 'assistant', text: '' },
    ]);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    setIsStreaming(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: priorHistory,
          language,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let errorMsg = 'Unable to get a response right now. Please try again.';
        try {
          const data = await response.json();
          if (data && typeof data.error === 'string') {
            errorMsg = data.error;
          }
        } catch {
          // keep default message
        }
        throw new Error(errorMsg);
      }

      if (!response.body) {
        throw new Error('Streaming response is unavailable.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';
      let streamError: string | null = null;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const parts = buffer.split('\n\n');
        buffer = parts.pop() || '';

        for (const chunk of parts) {
          const dataLine = chunk
            .split('\n')
            .find((line) => line.startsWith('data: '));
          if (!dataLine) continue;

          try {
            const payload = JSON.parse(dataLine.slice(6)) as {
              type?: string;
              text?: string;
              error?: string;
            };
            if (payload.type === 'delta' && payload.text) {
              accumulated += payload.text;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId ? { ...m, text: accumulated } : m
                )
              );
            } else if (payload.type === 'error') {
              streamError = payload.error || 'An unexpected error occurred.';
            }
          } catch {
            // ignore malformed SSE chunk
          }
        }
      }

      if (streamError) {
        setLastFailedPrompt(trimmed);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId
              ? { ...m, text: streamError || 'Something went wrong.', error: true }
              : m
          )
        );
      } else if (!accumulated.trim()) {
        setLastFailedPrompt(trimmed);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  text: 'No response was received. Please try again.',
                  error: true,
                }
              : m
          )
        );
      }
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        setMessages((prev) =>
          prev.filter((m) => m.id !== assistantMsgId || m.text.trim().length > 0)
        );
      } else {
        const msg =
          err instanceof Error && err.message
            ? err.message
            : 'Unable to reach the assistant. Please try again.';
        setLastFailedPrompt(trimmed);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId ? { ...m, text: msg, error: true } : m
          )
        );
      }
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      setIsStreaming(false);
    }
  };

  const handleRetry = () => {
    if (!lastFailedPrompt || isStreaming) return;
    const promptToRetry = lastFailedPrompt;
    setMessages((prev) => {
      const next = [...prev];
      if (next.length > 0 && next[next.length - 1].error) {
        next.pop();
      }
      if (next.length > 0 && next[next.length - 1].role === 'user') {
        next.pop();
      }
      return next;
    });
    void sendMessage(promptToRetry);
  };

  const handleComposerKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  return (
    <div
      id="gemini-chatbot-widget"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2 select-none"
    >
      {/* Chat Drawer */}
      {isOpen && (
        <div
          className="flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200/90 overflow-hidden w-[340px] sm:w-[392px] max-w-[calc(100vw-32px)] h-[520px] max-h-[calc(100vh-110px)] select-text animate-in slide-in-from-bottom-3 duration-200"
          role="dialog"
          aria-label="GEOVERSED AI Assistant"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0F172A] via-[#1A3258] to-[#1E3A8A] px-4 py-3 flex items-center justify-between text-white shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white/10 border border-[#D4A76A]/40 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[#D4A76A]" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold leading-tight font-['Poppins'] truncate">
                  {isHindi ? 'GEOVERSED सहायक' : 'GEOVERSED Assistant'}
                </h4>
                <p className="text-[11px] text-sky-200/90 flex items-center gap-1.5 leading-tight mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>{isHindi ? 'Gemini द्वारा संचालित' : 'Powered by Gemini'}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title={isHindi ? 'नई चैट शुरू करें' : 'New chat'}
                  aria-label="Clear conversation"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title={isHindi ? 'बंद करें' : 'Close'}
                aria-label="Close AI Assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F8FAFC]"
          >
            {messages.length === 0 ? (
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs">
                  <p className="text-xs font-semibold text-[#1A3258] font-['Poppins'] mb-1">
                    {isHindi
                      ? 'नमस्ते! मैं आपकी क्या मदद कर सकता हूँ?'
                      : 'Hello! How can I help you today?'}
                  </p>
                  <p className="text-[12px] text-slate-600 leading-relaxed">
                    {isHindi
                      ? 'GEOVERSED की GIS, Web-GIS, स्प्रिंगशेड पुनर्जीवन, AI सेवाओं, रिपोर्टों या सामान्य भू-स्थानिक प्रश्नों के बारे में पूछें।'
                      : 'Ask me about GEOVERSED services, Himalayan springshed reports, GIS training workshops, contact details, or general geospatial questions.'}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 px-1">
                    {isHindi ? 'सुझाए गए प्रश्न' : 'Quick questions'}
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {starterPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="text-left text-[12px] text-slate-700 bg-white hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 border border-slate-200/90 rounded-xl px-3 py-2 transition-colors cursor-pointer leading-snug"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg) => {
                if (msg.role === 'user') {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-blue-600 text-white px-3.5 py-2.5 text-[12.5px] leading-relaxed shadow-xs whitespace-pre-wrap break-words">
                        {msg.text}
                      </div>
                    </div>
                  );
                }

                if (msg.error) {
                  return (
                    <div key={msg.id} className="flex justify-start">
                      <div className="max-w-[90%] rounded-2xl rounded-bl-sm bg-red-50 border border-red-200 px-3.5 py-2.5 text-[12px] text-red-700 space-y-2">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
                          <span className="leading-relaxed">{msg.text}</span>
                        </div>
                        {lastFailedPrompt && (
                          <button
                            type="button"
                            onClick={handleRetry}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-700 hover:text-red-900 underline underline-offset-2 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>{isHindi ? 'पुनः प्रयास करें' : 'Retry'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex justify-start">
                    <div className="max-w-[90%] rounded-2xl rounded-bl-sm bg-white border border-slate-200/90 px-3.5 py-2.5 shadow-xs">
                      {msg.text ? (
                        <FormattedMessage text={msg.text} />
                      ) : (
                        <div className="flex items-center gap-1.5 py-1 px-0.5" aria-label="Thinking">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.2s]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.1s]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Quick Quote Strip */}
          {onOpenQuote && (
            <div className="px-3.5 py-2 bg-white border-t border-slate-100 flex items-center justify-between gap-2 shrink-0">
              <span className="text-[11px] text-slate-500 truncate">
                {isHindi ? 'कस्टम GIS प्रोजेक्ट चाहिए?' : 'Need a custom GIS proposal?'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenQuote();
                }}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-2 py-1 rounded-lg transition-colors cursor-pointer shrink-0 font-['Poppins']"
              >
                <FileText className="w-3 h-3" />
                <span>{isHindi ? 'कोटेशन मांगें' : 'Request Quote'}</span>
              </button>
            </div>
          )}

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="p-3 bg-white border-t border-slate-200/80 shrink-0"
          >
            <div className="flex items-end gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/15 transition-all">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleComposerKeyDown}
                rows={1}
                placeholder={
                  isHindi
                    ? 'अपना प्रश्न लिखें...'
                    : 'Ask about GIS, services, or reports...'
                }
                disabled={isStreaming}
                maxLength={4000}
                className="flex-1 bg-transparent text-[13px] text-slate-900 placeholder:text-slate-400 resize-none outline-none max-h-24 leading-5 disabled:opacity-60"
              />
              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopStreaming}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-900 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  aria-label="Stop generating"
                  title="Stop"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="w-8 h-8 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed"
                  aria-label="Send message"
                  title="Send"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* Floating Trigger Button */}
      <div className="flex items-center gap-2">
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 bg-white/95 md:backdrop-blur-sm border border-slate-200/80 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-800 shadow-md hover:bg-slate-50 transition-colors cursor-pointer font-['Poppins']"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>{isHindi ? 'AI सहायक' : 'Ask AI Assistant'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="group relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#1A3258] via-blue-700 to-sky-600 hover:from-[#0F172A] hover:to-blue-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer ring-4 ring-blue-500/25"
          aria-label={isOpen ? 'Close Gemini AI Assistant' : 'Open Gemini AI Assistant'}
          title="Ask GEOVERSED AI Assistant"
        >
          {isOpen ? (
            <X className="w-6 h-6 transition-transform duration-200" />
          ) : (
            <Sparkles className="w-6 h-6 text-[#D4A76A] transition-transform duration-200 group-hover:scale-110" />
          )}
        </button>
      </div>
    </div>
  );
};
