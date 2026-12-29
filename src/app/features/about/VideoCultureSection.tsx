import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import {
  COMPANY_CONFIG,
  CULTURE_GALLERY,
  CULTURE_PILLARS,
  VIDEO_REELS,
} from '../../core/config/company.config';
import { useReveal } from '../../shared/hooks/useReveal';

export function VideoCultureSection() {
  const [activeReelId, setActiveReelId] = useState(VIDEO_REELS[0].id);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { ref, visible } = useReveal();

  const currentReel =
    VIDEO_REELS.find((r) => r.id === activeReelId) ?? VIDEO_REELS[0];

  const handleSelectReel = (id: string) => {
    setActiveReelId(id);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="videos" className="bg-[#0B0C0E] py-20 text-white lg:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#F5A600]">Ingeniería en acción</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Ingeniería que genera confianza.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/70 md:text-base">
            {COMPANY_CONFIG.cultureLead}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <div className="relative aspect-video overflow-hidden bg-[#141619]">
              <video
                ref={videoRef}
                key={currentReel.id}
                src={currentReel.src}
                poster={currentReel.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="panel-swap h-full w-full object-cover"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5 md:p-7">
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-xs text-[#F5A600] tabular-nums">
                    Video referencial · {currentReel.duration}
                  </p>
                  <p className="mt-1 text-base font-semibold text-white md:text-lg">
                    {currentReel.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pausar video' : 'Reproducir video'}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-[#F5A600] text-[#0B0C0E] transition-colors hover:bg-[#DDA000]"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4 fill-current" />
                  )}
                </button>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              {currentReel.caption}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-4">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {VIDEO_REELS.map((reel, idx) => {
                const active = reel.id === currentReel.id;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => handleSelectReel(reel.id)}
                    aria-pressed={active}
                    className={`flex w-full items-start gap-4 py-5 text-left transition-colors ${
                      active ? 'text-white' : 'text-white/55 hover:text-white'
                    }`}
                  >
                    <span
                      className={`mt-1 font-[family-name:var(--font-mono)] text-xs tabular-nums ${
                        active ? 'text-[#F5A600]' : 'text-white/35'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-base font-semibold leading-snug">
                        {reel.title}
                      </p>
                      <p className="mt-1 text-sm text-white/60">{reel.subtitle}</p>
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-white/45 tabular-nums">
                      {reel.duration}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-6">
              {CULTURE_PILLARS.map((pillar) => (
                <div key={pillar.id}>
                  <h3 className="text-base font-semibold text-[#F5A600]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {CULTURE_GALLERY.map((photo) => (
            <figure key={photo.src} className="group overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-[#141619]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-white/60">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
