"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  LoaderCircle,
  MessageSquare,
  Redo2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ChatRole = "user" | "assistant";

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
};

type ApiMessage = {
  role: ChatRole;
  content: string;
};

const MAX_MESSAGE_LENGTH = 500;
const COUNTER_THRESHOLD = 400;
const WELCOME_ID = "welcome";

const WELCOME_MESSAGE: ChatMessage = {
  id: WELCOME_ID,
  role: "assistant",
  content:
    "Bonjour, je suis l'assistant virtuel de Diary Valisoa. Posez-moi une question sur son parcours, ses compétences, ses projets ou sa façon de le contacter.",
};

const SUGGESTIONS = [
  "Quelle est ta stack principale ?",
  "Parle-moi de ton projet phare",
  "Comment te contacter ?",
] as const;

const REVEAL_PATTERNS = [
  /^(?:\s*\S+)/,
  /^(?:\s*\S+){1,2}/,
  /^(?:\s*\S+){1,5}/,
] as const;

function getFriendlyError(status: number): string {
  if (status === 429) {
    return "L'assistant reçoit trop de demandes pour le moment. Merci de réessayer dans quelques instants.";
  }
  if (status === 400) {
    return "Votre message n'a pas pu être traité. Vérifiez sa longueur (500 caractères maximum) et réessayez.";
  }
  if (status >= 500) {
    return "L'assistant est momentanément indisponible. Merci de réessayer plus tard.";
  }
  return "Une erreur est survenue lors de la réponse. Merci de réessayer.";
}

function nextRevealPiece(pending: string): string {
  if (pending.length <= 2) return pending;
  const pattern =
    pending.length > 160
      ? REVEAL_PATTERNS[2]
      : pending.length > 60
        ? REVEAL_PATTERNS[1]
        : REVEAL_PATTERNS[0];
  return pattern.exec(pending)?.[0] ?? pending.slice(0, 2);
}

export default function PortfolioChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const rafRef = useRef<number | null>(null);
  const messageIdRef = useRef(0);
  const requestSeqRef = useRef(0);
  const streamingRef = useRef(false);

  const scrollToBottom = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [reduceMotion]);

  useEffect(() => {
    if (!isOpen) return;
    scrollToBottom();
  }, [messages, error, isStreaming, isOpen, scrollToBottom]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => textareaRef.current?.focus(), 120);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 112)}px`;
  }, [input, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        fabRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      requestSeqRef.current += 1;
      streamingRef.current = false;
      abortRef.current?.abort();
      abortRef.current = null;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  const resetConversation = () => {
    requestSeqRef.current += 1;
    streamingRef.current = false;
    abortRef.current?.abort();
    abortRef.current = null;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsStreaming(false);
    setMessages([WELCOME_MESSAGE]);
    setInput("");
    setError(null);
    textareaRef.current?.focus();
  };

  const sendMessage = async (rawContent: string) => {
    const content = rawContent.trim();
    if (!content || streamingRef.current) return;

    if (content.length > MAX_MESSAGE_LENGTH) {
      setError("Votre message ne doit pas dépasser 500 caractères.");
      return;
    }

    const seq = ++requestSeqRef.current;
    streamingRef.current = true;
    setError(null);
    setIsStreaming(true);
    setInput("");

    const controller = new AbortController();
    abortRef.current = controller;

    const userMessage: ChatMessage = {
      id: `user-${++messageIdRef.current}`,
      role: "user",
      content,
    };
    const assistantId = `assistant-${++messageIdRef.current}`;

    const history: ApiMessage[] = messages
      .filter(
        (message) =>
          message.id !== WELCOME_ID && message.content.trim().length > 0,
      )
      .map(({ role, content: messageContent }) => ({
        role,
        content: messageContent,
      }));

    setMessages((previous) => [
      ...previous,
      userMessage,
      { id: assistantId, role: "assistant", content: "" },
    ]);

    const isCurrent = () =>
      seq === requestSeqRef.current && !controller.signal.aborted;

    let pending = "";
    let done = false;
    let hasContent = false;

    const clearAnimation = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const endStreaming = (errorMessage?: string) => {
      if (!isCurrent()) return;
      clearAnimation();
      streamingRef.current = false;
      setIsStreaming(false);
      abortRef.current = null;

      if (errorMessage) {
        setMessages((previous) =>
          previous.filter(
            (item) =>
              item.id !== assistantId || item.content.trim().length > 0,
          ),
        );
        setError(errorMessage);
      } else if (!hasContent) {
        setMessages((previous) =>
          previous.filter((item) => item.id !== assistantId),
        );
        setError("L'assistant n'a pas renvoyé de réponse. Merci de réessayer.");
      }

      textareaRef.current?.focus();
    };

    const paint = () => {
      rafRef.current = null;
      if (!isCurrent()) return;

      if (!pending) {
        if (done) endStreaming();
        return;
      }

      const piece = nextRevealPiece(pending);
      pending = pending.slice(piece.length);
      if (piece.trim().length > 0) hasContent = true;

      setMessages((previous) =>
        previous.map((item) =>
          item.id === assistantId
            ? { ...item, content: item.content + piece }
            : item,
        ),
      );

      if (pending.length > 0) {
        rafRef.current = requestAnimationFrame(paint);
      } else if (done) {
        endStreaming();
      }
    };

    const schedulePaint = () => {
      if (rafRef.current === null && isCurrent()) {
        rafRef.current = requestAnimationFrame(paint);
      }
    };

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...history, { role: "user", content }],
        }),
        signal: controller.signal,
      });

      if (!isCurrent()) return;

      if (!response.ok) {
        endStreaming(getFriendlyError(response.status));
        return;
      }

      if (!response.body) {
        endStreaming("L'assistant n'a pas pu répondre. Merci de réessayer.");
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");

      while (true) {
        const { value, done: readerDone } = await reader.read();
        if (!isCurrent()) return;
        if (readerDone) break;
        if (value) {
          pending += decoder.decode(value, { stream: true });
          schedulePaint();
        }
      }

      if (!isCurrent()) return;
      pending += decoder.decode();
      done = true;

      if (pending.length === 0) {
        endStreaming();
      } else {
        schedulePaint();
      }
    } catch {
      if (!isCurrent()) return;
      endStreaming(
        "Impossible de joindre l'assistant. Vérifiez votre connexion et réessayez.",
      );
    }
  };

  const toggleChat = () => {
    if (isOpen) {
      setIsOpen(false);
      fabRef.current?.focus();
    } else {
      setIsOpen(true);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setInput(event.target.value.slice(0, MAX_MESSAGE_LENGTH));
  };

  const handleTextareaKeyDown = (
    event: ReactKeyboardEvent<HTMLTextAreaElement>,
  ) => {
    if (event.key !== "Enter" || event.shiftKey) return;
    if (event.nativeEvent.isComposing) return;
    event.preventDefault();
    if (!isStreaming) void sendMessage(input);
  };

  const lastMessageId = messages[messages.length - 1]?.id;
  const showSuggestions = messages.length === 1 && !isStreaming;
  const canReset = messages.length > 1 || isStreaming || error !== null;
  const showCounter = input.length >= COUNTER_THRESHOLD;

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="portfolio-chat-panel"
            id="portfolio-chat-panel"
            role="dialog"
            aria-label="Assistant virtuel de Diary Valisoa"
            data-lenis-prevent
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            style={{ transformOrigin: "bottom right" }}
            className="pointer-events-auto flex h-[min(600px,calc(100dvh-7rem))] w-[min(440px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground"
          >
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                  aria-hidden="true"
                >
                  <Sparkles className="size-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-semibold">
                    Assistant de Diary
                  </h2>
                  <p className="truncate text-xs text-muted-foreground">
                    {isStreaming ? "Réponse en cours..." : "Assistant IA"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetConversation}
                disabled={!canReset}
                aria-label="Réinitialiser la conversation"
                title="Réinitialiser la conversation"
                className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div
              ref={scrollRef}
              role="log"
              aria-live="polite"
              aria-label="Conversation"
              tabIndex={0}
              className="flex-1 space-y-4 overflow-y-auto overscroll-contain bg-muted/30 px-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/30"
            >
              {messages.map((message) => {
                const isUser = message.role === "user";
                const isLast = message.id === lastMessageId;
                const showTyping =
                  !isUser &&
                  message.content.length === 0 &&
                  isStreaming &&
                  isLast;

                return (
                  <div
                    key={message.id}
                    className={cn(
                      "flex items-end gap-2",
                      isUser ? "justify-end" : "justify-start",
                    )}
                  >
                    {!isUser && (
                      <div
                        className="mb-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                        aria-hidden="true"
                      >
                        <Sparkles className="size-3.5" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                        isUser
                          ? "rounded-lg bg-primary text-primary-foreground"
                          : "rounded-lg border border-border/70 bg-card text-card-foreground",
                      )}
                    >
                      {showTyping ? (
                        <span
                          className="flex items-center gap-1.5 py-0.5"
                          role="status"
                        >
                          <span className="sr-only">
                            L&apos;assistant rédige une réponse
                          </span>
                          {[0, 1, 2].map((index) => (
                            <span
                              key={index}
                              className="size-1.5 animate-bounce rounded-full bg-muted-foreground/70"
                              style={{ animationDelay: `${index * 140}ms` }}
                              aria-hidden="true"
                            />
                          ))}
                        </span>
                      ) : (
                        <>
                          <span className="whitespace-pre-wrap wrap-break-word">
                            {message.content}
                          </span>
                          {!isUser && isStreaming && isLast && (
                            <span
                              className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-pulse rounded-sm bg-primary/70"
                              aria-hidden="true"
                            />
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}

              {showSuggestions && (
                <div className="space-y-2 pt-1">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    Questions rapides
                  </p>
                  <div className="flex flex-col gap-2">
                    {SUGGESTIONS.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => void sendMessage(question)}
                        disabled={isStreaming}
                        className="group flex w-full items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2 text-left text-[13px] font-medium text-foreground transition-colors hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
                      >
                        <span>{question}</span>
                        <Redo2
                          className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-xs leading-relaxed text-destructive"
                >
                  <AlertCircle
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p>{error}</p>
                </div>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="border-t border-border bg-card px-3 pb-3 pt-3"
            >
              <div className="flex items-end gap-2 rounded-xl border border-border bg-muted/40 p-1 pl-3 transition-colors focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/15">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={handleInputChange}
                  onKeyDown={handleTextareaKeyDown}
                  rows={1}
                  maxLength={MAX_MESSAGE_LENGTH}
                  enterKeyHint="send"
                  placeholder="Écrivez votre message..."
                  aria-label="Votre message"
                  className="max-h-28 min-h-9 flex-1 resize-none bg-transparent py-2 text-sm leading-5 text-foreground outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  disabled={isStreaming || input.trim().length === 0}
                  aria-label={
                    isStreaming ? "Réponse en cours" : "Envoyer le message"
                  }
                  className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isStreaming ? (
                    <LoaderCircle
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Send className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              <div className="mt-1.5 flex min-h-4 items-center justify-between gap-2 px-0.5 text-[11px] text-muted-foreground">
                {showCounter && (
                  <span
                    className={cn(
                      "shrink-0 tabular-nums",
                      input.length >= MAX_MESSAGE_LENGTH
                        ? "text-destructive"
                        : "text-muted-foreground",
                    )}
                  >
                    {input.length}/{MAX_MESSAGE_LENGTH}
                  </span>
                )}
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={fabRef}
        type="button"
        onClick={toggleChat}
        aria-label={
          isOpen
            ? "Fermer l'assistant virtuel"
            : "Ouvrir l'assistant virtuel"
        }
        aria-expanded={isOpen}
        aria-controls={isOpen ? "portfolio-chat-panel" : undefined}
        className="pointer-events-auto relative flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.15 }}
              className="flex items-center justify-center"
            >
              <X className="size-6" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.15 }}
              className="flex items-center justify-center"
            >
              <MessageSquare className="size-6" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
