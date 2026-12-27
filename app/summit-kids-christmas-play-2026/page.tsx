import type { Metadata } from "next";
import { KidsPlayPlayer } from "@/components/KidsPlayPlayer";
import { BethlehemStar, NativityScene, NativitySky } from "@/components/NativityScene";
import { SharePlayButton } from "@/components/SharePlayButton";
import { getKidsChristmasPlay } from "@/lib/kids-christmas-play";
import { buildMetadata } from "@/lib/seo";

const play = getKidsChristmasPlay();

const shareImage = {
  url: "https://summitchurchrbc.com/images/summit-kids-christmas-play-2026-share.jpg",
  width: 1920,
  height: 1080,
  alt: "Summit Kids Christmas Play 2026 title screen",
  type: "image/jpeg",
};

const baseMetadata = buildMetadata({
  title: "Summit Kids Christmas Play 2026",
  description:
    "Watch the Summit Kids Christmas Play 2026 from Summit Church in Rainbow City, AL, or download the video.",
  path: "/summit-kids-christmas-play-2026/",
  image: shareImage.url,
});

// Text-message preview crawlers often do not follow the www -> non-www redirect,
// so this page's canonical and og:url use the non-www address that loads directly.
// Other pages keep the site-wide www canonical from buildMetadata.
const pageUrl = "https://summitchurchrbc.com/summit-kids-christmas-play-2026/";

export const metadata: Metadata = {
  ...baseMetadata,
  alternates: { ...baseMetadata.alternates, canonical: pageUrl },
  openGraph: {
    ...baseMetadata.openGraph,
    url: pageUrl,
    images: [shareImage],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [shareImage],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function SummitKidsChristmasPlayPage() {
  const downloadUrl = play.downloadUrl.trim();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070e22] text-[#faf7f2]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% -10%, #243a68 0%, #132445 38%, #0a1430 68%, #070e22 100%)",
        }}
      />
      <NativitySky className="pointer-events-none absolute inset-x-0 top-0 h-[420px] w-full" />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col px-5 pb-8 pt-6 sm:px-8 sm:pt-8">
        <BethlehemStar className="mx-auto h-28 w-32 sm:h-32 sm:w-36" />
        <h1 className="mt-3 text-center font-serif text-3xl font-semibold text-[#faf7f2] sm:text-5xl">
          <span className="block sm:inline">Summit Kids</span>{" "}
          <span className="block whitespace-nowrap sm:inline sm:whitespace-normal">Christmas Play 2026</span>
        </h1>
        <div className="mx-auto mt-4 h-px w-24 bg-[#c9a227]" aria-hidden="true" />
        <p className="mx-auto mt-4 max-w-xl text-center font-serif text-base leading-relaxed text-[#f6e7b2] sm:text-lg">
          “For unto you is born this day in the city of David a Saviour, which is Christ the Lord.”
        </p>
        <p className="mt-1 text-center text-xs tracking-[0.18em] text-[#e4cc7a]/90 uppercase">
          Luke 2:11
        </p>

        <div className="mt-8 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
          <KidsPlayPlayer videoUrl={play.videoUrl} title={play.title} />
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:items-start">
          <div className="flex w-full flex-col items-center sm:w-auto">
            {downloadUrl ? (
              <a
                href={downloadUrl}
                download
                className="inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2 rounded-sm border border-transparent bg-[#c9a227] px-8 py-3 text-base font-medium tracking-wide text-[#1a2a4a] transition-colors duration-200 hover:bg-[#e4cc7a] sm:w-auto"
              >
                <DownloadIcon />
                Download the video
              </a>
            ) : (
              <>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex min-h-12 w-full max-w-xs cursor-not-allowed items-center justify-center gap-2 rounded-sm border border-[#c9a227]/40 bg-[#c9a227]/45 px-8 py-3 text-base font-medium tracking-wide text-[#f8ecc0] sm:w-auto"
                >
                  <DownloadIcon />
                  Download the video
                </button>
                <p className="mt-2 max-w-xs text-center text-sm text-[#faf7f2]/80">
                  The download will be available when the video is ready.
                </p>
              </>
            )}
          </div>
          <SharePlayButton />
        </div>

        <div className="mt-6 flex justify-center">
          <NativityScene className="h-auto w-full max-w-2xl" />
        </div>

        <footer className="mt-2 border-t border-[#c9a227]/30 pt-6 text-center">
          <a
            href="https://www.summitchurchrbc.com/"
            className="inline-block py-2 text-base text-[#f8ecc0] underline decoration-[#c9a227] underline-offset-4 hover:text-white"
          >
            Visit Summit Church
          </a>
          <p className="mt-1 text-sm text-[#faf7f2]/70">summitchurchrbc.com</p>
        </footer>
      </main>
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M5 20h14" />
    </svg>
  );
}
