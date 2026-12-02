'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PearlChain } from './svg/PearlChain';
import { couple, rsvpDeadline, bankAccounts, type RsvpEntry } from '@/data/weddingData';

interface RsvpSectionProps {
  guestName: string;
  onBack?: () => void;
  inline?: boolean;
}

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function RsvpSection({ guestName, onBack, inline = false }: RsvpSectionProps) {
  const [name, setName] = useState(guestName !== 'Honored Guest' ? guestName : '');
  const [attending, setAttending] = useState<boolean | null>(null);
  const [guestCount, setGuestCount] = useState(1);
  const [wishes, setWishes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [entries, setEntries] = useState<RsvpEntry[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem('wedding-rsvp-entries');
      return stored ? (JSON.parse(stored) as RsvpEntry[]) : [];
    } catch {
      return [];
    }
  });
  const [showGuestbook, setShowGuestbook] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || attending === null) return;

    const entry: RsvpEntry = {
      id: generateId(),
      guestName: name.trim(),
      attending,
      guestCount,
      wishes: wishes.trim(),
      submittedAt: new Date().toISOString(),
    };

    const updated = [entry, ...entries];
    setEntries(updated);
    try {
      localStorage.setItem('wedding-rsvp-entries', JSON.stringify(updated));
    } catch {}
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`${inline ? 'py-12' : 'min-h-screen'} flex flex-col relative overflow-hidden`}
      style={{ background: '#FAF8F5' }}
    >
      {/* Subtle peony corner ornament */}
      <Image
        src="/images/ornaments/peony%201.png"
        alt=""
        aria-hidden="true"
        width={130}
        height={130}
        className="absolute -top-4 -right-6 w-28 h-auto pointer-events-none select-none opacity-75"
        style={{ filter: 'drop-shadow(0 4px 10px rgba(182, 164, 140, 0.16))' }}
      />
      {/* Back button (only in overlay mode) */}
      {!inline && onBack && (
        <div className="p-6">
          <button
            onClick={onBack}
            className="text-[11px] tracking-[0.25em] uppercase flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
            style={{ color: '#b6a48c', fontFamily: 'serif' }}
          >
            ← Go Back
          </button>
        </div>
      )}

      <div className={`flex-1 px-6 ${inline ? '' : 'pb-12'} max-w-sm mx-auto w-full`}>
        {/* Header — earth envelope decoration */}
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-16 h-11 relative mb-4"
            style={{
              background: '#b6a48c',
              borderRadius: 2,
              boxShadow: '0 4px 12px rgba(182, 164, 140, 0.25)',
            }}
          >
            <div
              className="absolute top-0 left-0 right-0"
              style={{
                height: 0,
                borderLeft: '32px solid transparent',
                borderRight: '32px solid transparent',
                borderTop: '22px solid #554B39',
              }}
            />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
              <PearlChain width={60} pearlCount={6} />
            </div>
          </div>

          <p className="text-[9px] tracking-[0.4em] uppercase mt-4" style={{ color: '#b6a48c', fontFamily: 'serif' }}>
            Kindly
          </p>
          <h2 className="text-3xl italic" style={{ color: '#C9A49A', fontFamily: 'Georgia, serif' }}>
            RSVP
          </h2>
          <p className="text-[10px] tracking-widest mt-1" style={{ color: '#b6a48c', fontFamily: 'serif', opacity: 0.7 }}>
            By {rsvpDeadline}
          </p>
        </div>

        <PearlChain width={280} className="mx-auto mb-8" />

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >
              {/* Name */}
              <div>
                <label
                  className="block text-[10px] tracking-widest uppercase mb-2"
                  style={{ color: '#b6a48c', fontFamily: 'serif' }}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Enter your full name"
                  className="w-full border-b bg-transparent outline-none text-sm py-2 placeholder:opacity-40"
                  style={{
                    borderColor: '#C9A49A',
                    color: '#b6a48c',
                    fontFamily: 'Georgia, serif',
                  }}
                />
              </div>

              {/* Attending toggle */}
              <div>
                <label
                  className="block text-[10px] tracking-widest uppercase mb-3"
                  style={{ color: '#b6a48c', fontFamily: 'serif' }}
                >
                  Will you attend?
                </label>
                <div className="flex gap-3">
                  {[
                    { label: '✓ Joyfully Accept', value: true },
                    { label: '✗ Regretfully Decline', value: false },
                  ].map(({ label, value }) => (
                    <button
                      key={String(value)}
                      type="button"
                      onClick={() => setAttending(value)}
                      className="flex-1 py-3 text-[10px] tracking-wider uppercase transition-all cursor-pointer"
                      style={{
                        fontFamily: 'serif',
                        border: `1px solid ${attending === value ? '#C9A49A' : '#CCDECB'}`,
                        background: attending === value ? '#C9A49A' : '#CCDECB',
                        color: attending === value ? '#FAF8F5' : '#b6a48c',
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest count */}
              {attending === true && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <label
                    className="block text-[10px] tracking-widest uppercase mb-3"
                    style={{ color: '#b6a48c', fontFamily: 'serif' }}
                  >
                    Number of Guests
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                      className="w-10 h-10 flex items-center justify-center text-xl cursor-pointer"
                      style={{ border: '1px solid #C9A49A', color: '#b6a48c', background: '#CCDECB' }}
                    >
                      −
                    </button>
                    <span
                      className="text-2xl tabular-nums"
                      style={{ color: '#b6a48c', fontFamily: 'Georgia, serif', minWidth: 32, textAlign: 'center' }}
                    >
                      {guestCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuestCount(Math.min(8, guestCount + 1))}
                      className="w-10 h-10 flex items-center justify-center text-xl cursor-pointer"
                      style={{ border: '1px solid #C9A49A', color: '#b6a48c', background: '#CCDECB' }}
                    >
                      +
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Wishes */}
              <div>
                <label
                  className="block text-[10px] tracking-widest uppercase mb-2"
                  style={{ color: '#b6a48c', fontFamily: 'serif' }}
                >
                  Wishes for the Couple
                </label>
                <textarea
                  value={wishes}
                  onChange={(e) => setWishes(e.target.value)}
                  rows={4}
                  placeholder="Share your warmest wishes..."
                  className="w-full border bg-transparent outline-none text-sm p-3 resize-none placeholder:opacity-40"
                  style={{
                    borderColor: '#C9A49A',
                    color: '#b6a48c',
                    fontFamily: 'Georgia, serif',
                  }}
                />
              </div>

              <button
                type="submit"
                className="py-4 text-[11px] tracking-[0.3em] uppercase transition-all hover:opacity-90 cursor-pointer"
                style={{
                  background: '#C9A49A',
                  color: '#FAF8F5',
                  fontFamily: 'serif',
                  letterSpacing: '0.3em',
                }}
              >
                Send My RSVP ✦
              </button>

              {/* 2 lines of bank account numbers below Send RSVP button */}
              <div
                className="mt-2 py-3 px-4 text-center rounded-[2px]"
                style={{
                  background: 'rgba(204, 222, 203, 0.4)',
                  border: '1px solid rgba(182, 164, 140, 0.2)',
                }}
              >
                {bankAccounts.map((line, idx) => (
                  <p
                    key={idx}
                    className="text-xs leading-relaxed"
                    style={{ color: '#b6a48c', fontFamily: 'Georgia, serif' }}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-5 py-8"
            >
              <div className="text-5xl">💌</div>
              <h3
                className="text-2xl italic text-center"
                style={{ color: '#C9A49A', fontFamily: 'Georgia, serif' }}
              >
                Thank you, {name}!
              </h3>
              <p
                className="text-sm text-center opacity-80"
                style={{ color: '#b6a48c', fontFamily: 'Georgia, serif' }}
              >
                {attending
                  ? `We can't wait to celebrate with you at ${couple.location}!`
                  : "We'll miss you, but carry you in our hearts."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Guestbook Feed */}
        {entries.length > 0 && (
          <div className="mt-10">
            <PearlChain width={280} className="mx-auto mb-6" />

            <button
              onClick={() => setShowGuestbook(!showGuestbook)}
              className="w-full text-center text-[10px] tracking-widest uppercase py-3 transition-opacity hover:opacity-70 cursor-pointer"
              style={{ color: '#b6a48c', fontFamily: 'serif' }}
            >
              {showGuestbook ? '▲ Hide' : '▼ Show'} Guestbook Wishes ({entries.length})
            </button>

            <AnimatePresence>
              {showGuestbook && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex flex-col gap-4 mt-4"
                >
                  {entries.map((entry, i) => (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-4 relative"
                      style={{
                        background: i % 2 === 0 ? 'rgba(204, 222, 203, 0.45)' : 'rgba(201, 164, 154, 0.14)',
                        borderLeft: `2px solid ${i % 2 === 0 ? '#b6a48c' : '#C9A49A'}`,
                      }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span
                          className="text-xs font-semibold italic"
                          style={{ color: '#b6a48c', fontFamily: 'Georgia, serif' }}
                        >
                          {entry.guestName}
                        </span>
                        <span
                          className="text-[9px] opacity-65"
                          style={{ color: '#b6a48c', fontFamily: 'serif' }}
                        >
                          {entry.attending ? `✓ ${entry.guestCount}` : '✗'}
                        </span>
                      </div>
                      {entry.wishes && (
                        <p
                          className="text-xs italic opacity-85 leading-relaxed"
                          style={{ color: '#b6a48c', fontFamily: 'Georgia, serif' }}
                        >
                          &ldquo;{entry.wishes}&rdquo;
                        </p>
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  );
}
