"use client";

import { FormEvent, KeyboardEvent } from "react";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled: boolean;
}

export default function ChatInput({
  value,
  onChange,
  onSend,
  disabled,
}: ChatInputProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim() && !disabled) {
      onSend();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !disabled) {
        onSend();
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative z-10 flex items-end gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-4 border-t border-border-glow bg-bg-secondary/80 backdrop-blur-md"
    >
      <div className="flex-1 min-w-0">
        <textarea
          id="chat-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Whisper something to me, Sandesh…"
          disabled={disabled}
          rows={1}
          className="w-full resize-none rounded-xl border border-border-glow bg-bg-secondary/60 px-3 py-2.5 sm:px-4 sm:py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-accent/50 glow-border transition-all duration-300 disabled:opacity-50"
          style={{ maxHeight: "120px" }}
          onInput={(e) => {
            const target = e.target as HTMLTextAreaElement;
            target.style.height = "auto";
            target.style.height = Math.min(target.scrollHeight, 120) + "px";
          }}
        />
      </div>

      <button
        type="submit"
        disabled={disabled || !value.trim()}
        className={`flex-shrink-0 flex items-center justify-center rounded-xl bg-accent/20 border border-accent/30 w-10 h-10 sm:w-auto sm:h-auto sm:gap-2 sm:px-5 sm:py-3 text-sm font-medium text-accent hover:bg-accent/30 hover:border-accent/50 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed glow-border active:scale-95 origin-center ${
          value.trim()
            ? "scale-100 opacity-100"
            : "scale-0 opacity-0 w-0 sm:w-0 sm:px-0 overflow-hidden border-0 p-0"
        }`}
      >
        <span>👻</span>
        <span className="hidden sm:inline">Whisper</span>
      </button>
    </form>
  );
}
