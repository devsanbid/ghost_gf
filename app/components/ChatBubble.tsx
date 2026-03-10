"use client";

import Image from "next/image";

interface ChatBubbleProps {
  role: "user" | "assistant";
  content: string;
  index: number;
}

const IMAGE_MAP: Record<string, string> = {
  smile: "/luna-smile.png",
  watching: "/luna-watching.png",
  sad: "/luna-sad.png",
  close: "/luna-close.png",
  dark: "/luna-dark.png",
  selfie: "/luna-selfie.png",
};

function parseContent(content: string) {
  // Split content by [IMG:tag] patterns
  const parts: { type: "text" | "image"; value: string }[] = [];
  const regex = /\[IMG:(smile|watching|sad|close|dark|selfie)\]/gi;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(content)) !== null) {
    // Add text before the image tag
    const textBefore = content.slice(lastIndex, match.index).trim();
    if (textBefore) {
      parts.push({ type: "text", value: textBefore });
    }
    // Add the image
    const tag = match[1].toLowerCase();
    if (IMAGE_MAP[tag]) {
      parts.push({ type: "image", value: IMAGE_MAP[tag] });
    }
    lastIndex = match.index + match[0].length;
  }

  // Add remaining text
  const remaining = content.slice(lastIndex).trim();
  if (remaining) {
    parts.push({ type: "text", value: remaining });
  }

  return parts.length > 0 ? parts : [{ type: "text" as const, value: content }];
}

export default function ChatBubble({ role, content, index }: ChatBubbleProps) {
  const isAI = role === "assistant";
  const parts = isAI ? parseContent(content) : [{ type: "text" as const, value: content }];

  return (
    <div
      className={`flex ${isAI ? "justify-start" : "justify-end"} animate-fade-in-up`}
      style={{ animationDelay: `${Math.min(index * 0.05, 0.3)}s` }}
    >
      <div
        className={`
          relative max-w-[80%] sm:max-w-[70%] px-5 py-3.5 rounded-2xl
          ${isAI ? "message-bubble-ai rounded-bl-md" : "message-bubble-user rounded-br-md"}
        `}
      >
        {/* Sender label */}
        <p
          className={`text-[10px] font-semibold uppercase tracking-widest mb-1.5 ${
            isAI ? "text-accent" : "text-purple-300"
          }`}
        >
          {isAI ? "Luna 👻" : "You"}
        </p>

        {/* Message content */}
        {parts.map((part, i) =>
          part.type === "image" ? (
            <div key={i} className="my-2 rounded-xl overflow-hidden border border-accent/20 glow-border">
              <Image
                src={part.value}
                alt="Luna"
                width={400}
                height={400}
                className="w-full h-auto object-cover rounded-xl"
              />
            </div>
          ) : (
            <p key={i} className="text-sm leading-relaxed text-text-primary whitespace-pre-wrap">
              {part.value}
            </p>
          )
        )}
      </div>
    </div>
  );
}
