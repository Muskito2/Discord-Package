import Tippy from "@tippyjs/react";
import Image from "next/image";
import Twemoji from "react-twemoji";
import emojis from "../json/demo/emojis.json";

type RecentEmoji = { name: string; count: number };
const emojiNames: Record<string, string> = emojis;

export function sizeRecentEmojis(entries: RecentEmoji[]) {
  const recent = entries
    .filter((entry) => typeof entry?.name === "string" && entry.name && Number.isFinite(entry.count) && entry.count > 0)
    .sort((left, right) => right.count - left.count)
    .slice(0, 30);
  if (!recent.length) return [];

  const minimum = Math.log(recent[recent.length - 1].count);
  const range = Math.log(recent[0].count) - minimum;

  return recent.map((entry) => ({
    ...entry,
    size: range ? 24 + 34 * (Math.log(entry.count) - minimum) / range : 34,
  }));
}

export default function RecentEmojiCloud({ entries, onCopy }: {
  entries: RecentEmoji[];
  onCopy: (value: string) => void;
}) {
  return (
    <ul className="recent-emoji-cloud" aria-label="Recent emojis by frequency">
      {sizeRecentEmojis(entries).map(({ name, count, size }) => {
        const shortcode = name.replace(/^:|:$/g, "");
        const custom = /^\d{8,}$/.test(shortcode);
        const emoji = Object.hasOwn(emojiNames, shortcode)
          ? emojiNames[shortcode]
          : /\p{Emoji_Presentation}|\p{Extended_Pictographic}/u.test(shortcode) ? shortcode : "☺️";
        const usage = `${count} ${count === 1 ? "use" : "uses"}`;
        const description = custom ? `Custom emoji: ${usage}` : `:${shortcode}: · ${usage}`;

        return (
          <li key={name}>
            <Tippy content={description} animation="scale">
              <button
                type="button"
                className="recent-emoji"
                style={{ fontSize: size }}
                aria-label={`Copy ${description}`}
                onClick={() => onCopy(custom ? `${shortcode}: ${count} times` : `:${shortcode}: - ${count} times`)}
              >
                {custom ? (
                  <Image src={`https://cdn.discordapp.com/emojis/${shortcode}.png`} alt="" width={58} height={58} draggable={false} unoptimized />
                ) : (
                  <Twemoji options={{ className: "twemoji" }}>{emoji}</Twemoji>
                )}
              </button>
            </Tippy>
          </li>
        );
      })}
    </ul>
  );
}
