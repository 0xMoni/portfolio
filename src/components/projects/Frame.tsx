import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  frame: "phone" | "browser";
  url?: string;
  priority?: boolean;
  sizes?: string;
};

/** Neutral device chrome around a real screenshot. */
export function Frame({ src, alt, width, height, frame, url, priority, sizes }: Props) {
  if (frame === "phone") {
    return (
      <div className="mx-auto w-full max-w-[15rem] rounded-[2rem] border border-line-strong bg-surface p-2 shadow-[0_1px_0_var(--line),0_24px_48px_-24px_rgb(0_0_0/0.35)]">
        <div className="overflow-hidden rounded-[1.5rem] border border-line">
          <Image src={src} alt={alt} width={width} height={height} priority={priority} sizes={sizes ?? "240px"} className="h-auto w-full" />
        </div>
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-lg border border-line-strong bg-surface shadow-[0_24px_48px_-28px_rgb(0_0_0/0.35)]">
      <div className="flex h-8 items-center gap-2 border-b border-line px-3" aria-hidden>
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        {url && <span className="ml-2 truncate font-mono text-[10px] text-fg-3">{url.replace(/^https?:\/\//, "")}</span>}
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes ?? "(min-width: 1024px) 640px, 100vw"}
        className="h-auto w-full"
      />
    </div>
  );
}
