"use client";

import { useState } from "react";

const SHARE_URL = "https://summitchurchrbc.com/summit-kids-christmas-play-2026/";
const SHARE_TITLE = "Summit Kids Christmas Play 2026";

export function SharePlayButton() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  async function onShare() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: SHARE_TITLE,
          text: "Watch the Summit Kids Christmas Play 2026",
          url: SHARE_URL,
        });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    await copyLink();
  }

  return (
    <div className="flex w-full flex-col items-center sm:w-auto">
      <button
        type="button"
        onClick={onShare}
        className="inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2 rounded-sm border border-[#e4cc7a] bg-transparent px-8 py-3 text-base font-medium tracking-wide text-[#f8ecc0] transition-colors duration-200 hover:bg-[#c9a227]/15 sm:w-auto"
      >
        <ShareIcon />
        Share
      </button>
      <p className="mt-2 min-h-5 text-sm text-[#f8ecc0]" role="status" aria-live="polite">
        {status === "copied" ? "Link copied" : null}
        {status === "failed" ? "Copy this link: summitchurchrbc.com/summit-kids-christmas-play-2026/" : null}
      </p>
    </div>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path strokeLinecap="round" d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" />
    </svg>
  );
}
