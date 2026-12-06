'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PearlChain } from './svg/PearlChain';
import { couple, rsvpDeadline, bankAccounts, type RsvpEntry } from '@/data/weddingData';

interface RsvpSectionProps {
  guestName: string;
  onBack?: () => void;
  inline?: boolean;
}

function getInitialGuestName(guestName: string): string {
  const normalized = guestName.trim().toLowerCase();
  if (!normalized || normalized === 'honored guest' || normalized === 'tamu terhormat') {
    return '';
  }
  return guestName;
}

export function RsvpSection({ guestName, onBack, inline = false }: RsvpSectionProps) {
  const [name, setName] = useState(() => getInitialGuestName(guestName));
  const [attending, setAttending] = useState<boolean | null>(null);
  const [guestCount, setGuestCount] = useState(1);
  const [wishes, setWishes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [entries, setEntries] = useState<RsvpEntry[]>([]);
  const [isLoadingEntries, setIsLoadingEntries] = useState(true);
  const [showGuestbook, setShowGuestbook] = useState(false);

  const fetchEntries = useCallback(async () => {
    try {
      const res = await fetch('/api/rsvp', { cache: 'no-store' });
      const rawText = await res.text();
      const parsed = JSON.parse(rawText) as {
        status?: string;
        data?: RsvpEntry[];
      };
      if (res.ok && parsed.status === 'success' && Array.isArray(parsed.data)) {
        setEntries(parsed.data);
      }
    } catch {
      // Silently ignore background fetch errors for guestbook feed
    } finally {
      setIsLoadingEntries(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetch('/api/rsvp', { cache: 'no-store' })
      .then((res) => res.text().then((rawText) => ({ ok: res.ok, rawText })))
      .then(({ ok, rawText }) => {
        if (cancelled) return;
        const parsed = JSON.parse(rawText) as {
          status?: string;
          data?: RsvpEntry[];
        };
        if (ok && parsed.status === 'success' && Array.isArray(parsed.data)) {
          setEntries(parsed.data);
        }
      })
      .catch(() => {
        // Silently ignore background fetch errors for guestbook feed
      })
      .finally(() => {
        if (!cancelled) setIsLoadingEntries(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => {
      setSubmitted(false);
      setName(getInitialGuestName(guestName));
      setAttending(null);
      setGuestCount(1);
      setWishes('');
      setErrorMsg(null);
    }, 7000);

    return () => clearTimeout(timer);
  }, [submitted, guestName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || attending === null || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          attending: attending ? 'Hadir' : 'Tidak Hadir',
          guests: attending ? guestCount : '-',
          wishes: wishes.trim() || '-',
        }),
      });

      const rawText = await res.text();
      let data: { status?: string; message?: string } = {};
      try {
        data = JSON.parse(rawText) as { status?: string; message?: string };
      } catch {
        throw new Error(
          'Server sedang sibuk atau koneksi terputus. Silakan coba kirim ulang beberapa detik lagi.'
        );
      }

      if (!res.ok || data.status === 'error') {
        throw new Error(data.message || 'Gagal mengirim RSVP. Silakan coba lagi.');
      }

      const newEntry: RsvpEntry = {
        id: `temp-${Date.now()}`,
        guestName: name.trim(),
        attending,
        guestCount: attending ? guestCount : 0,
        wishes: wishes.trim(),
        submittedAt: new Date().toISOString(),
      };

      setEntries((prev) => [newEntry, ...prev]);
      setSubmitted(true);
      fetchEntries();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Gagal mengirim RSVP. Silakan coba lagi.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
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
            ← Kembali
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
            Konfirmasi Kehadiran
          </p>
          <h2 className="text-3xl italic" style={{ color: '#C9A49A', fontFamily: 'Georgia, serif' }}>
            RSVP
          </h2>
          <p className="text-[10px] tracking-widest mt-1" style={{ color: '#b6a48c', fontFamily: 'serif', opacity: 0.7 }}>
            {rsvpDeadline}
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
                  Nama Anda
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Masukkan nama lengkap Anda"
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
                  Apakah Anda akan hadir?
                </label>
                <div className="flex gap-3">
                  {[
                    { label: '✓ Hadir', value: true },
                    { label: '✗ Tidak Hadir', value: false },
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
                    Jumlah Tamu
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
                  Ucapan &amp; Doa untuk Mempelai
                </label>
                <textarea
                  value={wishes}
                  onChange={(e) => setWishes(e.target.value)}
                  rows={4}
                  placeholder="Tuliskan ucapan dan doa terbaik Anda..."
                  className="w-full border bg-transparent outline-none text-sm p-3 resize-none placeholder:opacity-40"
                  style={{
                    borderColor: '#C9A49A',
                    color: '#b6a48c',
                    fontFamily: 'Georgia, serif',
                  }}
                />
              </div>

              {errorMsg && (
                <p
                  className="text-xs text-center py-2 px-3 rounded-[2px]"
                  style={{
                    background: 'rgba(201, 164, 154, 0.2)',
                    border: '1px solid #C9A49A',
                    color: '#554B39',
                    fontFamily: 'serif',
                  }}
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting || attending === null}
                className="py-4 text-[11px] tracking-[0.3em] uppercase transition-all hover:opacity-90 disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
                style={{
                  background: '#C9A49A',
                  color: '#FAF8F5',
                  fontFamily: 'serif',
                  letterSpacing: '0.3em',
                }}
              >
                {isSubmitting ? 'Mengirim RSVP...' : 'Kirim RSVP ✦'}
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
                Terima kasih, {name}!
              </h3>
              <p
                className="text-sm text-center opacity-80"
                style={{ color: '#b6a48c', fontFamily: 'Georgia, serif' }}
              >
                {attending
                  ? `Kami sangat menantikan kehadiran Anda di ${couple.location}!`
                  : 'Doa dan restu Anda sangat berarti bagi kami.'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Guestbook Feed (from Google Sheet) */}
        {(isLoadingEntries || entries.length > 0) && (
          <div className="mt-10">
            <PearlChain width={280} className="mx-auto mb-6" />

            {isLoadingEntries ? (
              <p
                className="text-center text-[10px] tracking-widest uppercase py-3 opacity-70"
                style={{ color: '#b6a48c', fontFamily: 'serif' }}
              >
                Memuat Ucapan Tamu...
              </p>
            ) : (
              <>
                <button
                  onClick={() => setShowGuestbook(!showGuestbook)}
                  className="w-full text-center text-[10px] tracking-widest uppercase py-3 transition-opacity hover:opacity-70 cursor-pointer"
                  style={{ color: '#b6a48c', fontFamily: 'serif' }}
                >
                  {showGuestbook ? '▲ Sembunyikan' : '▼ Lihat'} Ucapan Tamu ({entries.length})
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
                          transition={{ delay: Math.min(i * 0.05, 0.4) }}
                          className="p-4 relative"
                          style={{
                            background: i % 2 === 0 ? 'rgba(204, 222, 203, 0.45)' : 'rgba(201, 164, 154, 0.14)',
                            borderLeft: `2px solid ${i % 2 === 0 ? '#b6a48c' : '#C9A49A'}`,
                          }}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <span
                              className="text-xs font-semibold italic"
                              style={{ color: '#554B39', fontFamily: 'Georgia, serif' }}
                            >
                              {entry.guestName}
                            </span>
                            <span
                              className="text-[9px] opacity-75"
                              style={{ color: '#6E624B', fontFamily: 'serif' }}
                            >
                              {entry.attending ? `✓ ${entry.guestCount}` : '✗'}
                            </span>
                          </div>
                          {entry.wishes && (
                            <p
                              className="text-xs italic leading-relaxed"
                              style={{ color: '#6E624B', fontFamily: 'Georgia, serif' }}
                            >
                              &ldquo;{entry.wishes}&rdquo;
                            </p>
                          )}
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
