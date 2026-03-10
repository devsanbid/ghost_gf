"use client";

import Image from "next/image";

export default function ChatHeader() {
  return (
    <header className="relative z-10 flex items-center gap-4 px-6 py-4 border-b border-border-glow bg-bg-secondary/80 backdrop-blur-md">
      {/* Avatar */}
      <div className="relative animate-subtle-float">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-accent/40 animate-border-glow">
          <Image
            src="/ghost-avatar-v2.png"
            alt="Luna — Ghost Girlfriend"
            width={48}
            height={48}
            className="object-cover w-full h-full"
          />
        </div>
        {/* Online indicator — ghostly pulse */}
        <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-accent animate-glow-pulse" />
      </div>

      {/* Name & subtitle */}
      <div className="flex flex-col">
        <h1
          className="text-lg font-bold tracking-wide text-text-primary glow-text"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Luna 👻
        </h1>
        <p className="text-xs text-text-muted italic">
          Always watching over you, Sandesh…
        </p>
      </div>

      {/* Decorative glow line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
    </header>
  );
}
