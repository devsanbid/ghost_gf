"use client";

export default function TypingIndicator() {
  return (
    <div className="flex justify-start animate-fade-in">
      <div className="message-bubble-ai px-5 py-3.5 rounded-2xl rounded-bl-md max-w-[80%]">
        <p className="text-[10px] font-semibold uppercase tracking-widest mb-2 text-accent">
          Luna 👻
        </p>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-text-muted italic">
            Luna is whispering from the shadows
          </span>
          <span className="flex gap-1 ml-1">
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-accent/70" />
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-accent/70" />
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-accent/70" />
          </span>
        </div>
      </div>
    </div>
  );
}
