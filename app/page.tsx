'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { EnvelopeCover } from '@/components/EnvelopeCover';
import { VinylPlayer } from '@/components/VinylPlayer';
import { ScrapbookMain, DetailsView, StoryView } from '@/components/ScrapbookMain';
import { CountdownOverlay } from '@/components/CountdownOverlay';
import { RsvpSection } from '@/components/RsvpSection';

type SectionView = 'main' | 'countdown' | 'details' | 'story' | 'rsvp';

function WeddingApp() {
  const searchParams = useSearchParams();
  const guestName = searchParams.get('to') ?? 'Honored Guest';

  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [currentView, setCurrentView] = useState<SectionView>('main');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio('/music/wedding-theme.mp3');
    audio.loop = true;
    audio.volume = 0.4;
    audio.addEventListener('error', () => {
      // Audio file not present yet — UI toggle still animates smoothly
    });
    audioRef.current = audio;

    return () => {
      audio.pause();
    };
  }, []);

  const handleStartAudio = () => {
    setIsPlaying(true);
    audioRef.current?.play().catch(() => {
      // Autoplay blocked or file missing — UI toggle still animates smoothly
    });
  };

  const handleToggleAudio = () => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      handleStartAudio();
    }
  };

  return (
    // Mobile-first container — max 480px centered, paper-cream backdrop on larger screens
    <div
      className={`min-h-screen flex items-start justify-center ${
        !envelopeOpened ? 'h-screen overflow-hidden' : ''
      }`}
      style={{ background: '#CCDECB' }}
    >
      {/* Muted backdrop decoration for desktop */}
      <div
        className="hidden md:block fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.3'/%3E%3C/svg%3E")`,
          opacity: 0.4,
        }}
      />

      {/* The invitation — max 480px like a phone/stationery frame */}
      <div
        className="relative w-full max-w-[480px] min-h-screen overflow-hidden"
        style={{ background: '#FAF8F5', boxShadow: '0 0 80px rgba(182, 164, 140, 0.25)' }}
      >
        {/* Envelope cover — fixed overlay until opened */}
        <AnimatePresence>
          {!envelopeOpened && (
            <EnvelopeCover
              guestName={guestName}
              onStartOpen={handleStartAudio}
              onOpen={() => setEnvelopeOpened(true)}
            />
          )}
        </AnimatePresence>

        {/* Vinyl player — visible after envelope opens */}
        {envelopeOpened && (
          <VinylPlayer isPlaying={isPlaying} onToggle={handleToggleAudio} />
        )}

        {/* Main content views */}
        <AnimatePresence mode="wait">
          {envelopeOpened && currentView === 'main' && (
            <ScrapbookMain
              key="main"
              guestName={guestName}
              onNavigate={setCurrentView}
            />
          )}
          {envelopeOpened && currentView === 'countdown' && (
            <CountdownOverlay
              key="countdown"
              onBack={() => setCurrentView('main')}
            />
          )}
          {envelopeOpened && currentView === 'details' && (
            <DetailsView
              key="details"
              onBack={() => setCurrentView('main')}
            />
          )}
          {envelopeOpened && currentView === 'story' && (
            <StoryView
              key="story"
              onBack={() => setCurrentView('main')}
            />
          )}
          {envelopeOpened && currentView === 'rsvp' && (
            <RsvpSection
              key="rsvp"
              guestName={guestName}
              onBack={() => setCurrentView('main')}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen flex items-center justify-center"
          style={{ background: '#CCDECB' }}
        >
          <div
            className="w-4 h-4 rounded-full animate-pulse"
            style={{ background: '#C9A49A' }}
          />
        </div>
      }
    >
      <WeddingApp />
    </Suspense>
  );
}
