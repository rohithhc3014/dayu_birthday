
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Disc3,
  Music,
  Pause,
  Play,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { birthdayConfig } from '../config/birthday';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export const MusicPlayer: React.FC = () => {
  const songs = birthdayConfig.music.songs;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldPlayRef = useRef(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioMissing, setAudioMissing] = useState(false);

  const currentSong = songs[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Load and play the selected song.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    audio.load();
    setCurrentTime(0);
    setDuration(0);
    setAudioMissing(false);

    if (shouldPlayRef.current) {
      // Playback starts when the new audio is ready.
    }
  }, [currentSong?.src]);

  const playTrack = (index: number) => {
    if (!songs.length) return;

    const nextIndex = (index + songs.length) % songs.length;

    if (nextIndex === currentIndex) {
      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = 0;
        audio.play().catch(() => setAudioMissing(true));
      }
      return;
    }

    shouldPlayRef.current = true;
    setCurrentIndex(nextIndex);
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
      setAudioMissing(false);
    } catch {
      setIsPlaying(false);
      setAudioMissing(true);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const time = Number(e.target.value);
    audio.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolumeChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const nextVolume = Number(e.target.value);

    setVolume(nextVolume);

    if (audioRef.current) {
      audioRef.current.volume = nextVolume;

      if (nextVolume > 0) {
        audioRef.current.muted = false;
        setIsMuted(false);
      }
    }
  };

  const equalizerBars = [0.45, 0.85, 0.6, 1, 0.7, 0.9, 0.5];

  if (!currentSong) {
    return (
      <section id="music" className="px-4 py-20 text-center text-white">
        No songs have been added to the playlist yet. ❤️
      </section>
    );
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={currentSong.src}
        preload="metadata"
        onPlay={() => {
          setIsPlaying(true);
          shouldPlayRef.current = false;
        }}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration);
            setAudioMissing(false);
          }
        }}
        onCanPlay={() => {
          if (shouldPlayRef.current && audioRef.current) {
            shouldPlayRef.current = false;
            audioRef.current.play().catch(() => {
              setIsPlaying(false);
              setAudioMissing(true);
            });
          }
        }}
        onEnded={() => {
          playTrack(currentIndex + 1);
        }}
        onError={() => {
          setIsPlaying(false);
          shouldPlayRef.current = false;
          setAudioMissing(true);
        }}
      />

      <section
        id="music"
        className="relative z-10 mx-auto max-w-4xl px-4 py-20 sm:px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/40 bg-[#FFF9F5]/10 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-[#E8C88F]">
            <Music className="h-3.5 w-3.5 text-[#F8C8DC]" />
            <span>Soundtrack of Us</span>
          </div>

          <h2 className="font-display text-3xl font-bold text-[#FFF9F5] text-glow sm:text-5xl">
            {birthdayConfig.music.heading}
          </h2>

          {birthdayConfig.music.subtitle && (
            <p className="mx-auto mt-4 max-w-2xl font-romantic text-lg italic text-[#F8C8DC]">
              {birthdayConfig.music.subtitle}
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass-card mt-10 rounded-3xl p-6 sm:p-10"
        >
          <div className="flex flex-col items-center gap-8 md:flex-row">

            {/* Rotating Vinyl */}
            <div className="relative flex h-44 w-44 shrink-0 items-center justify-center sm:h-52 sm:w-52">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#EFA8C8]/35 via-[#E8C88F]/25 to-[#DCC6F5]/35 blur-xl" />

              <motion.div
                animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                transition={
                  isPlaying
                    ? { duration: 7, repeat: Infinity, ease: 'linear' }
                    : { duration: 0.5 }
                }
                className="relative flex h-40 w-40 items-center justify-center rounded-full border-4 border-[#E8C88F]/60 bg-gradient-to-br from-[#1f132a] via-[#30203F] to-[#190e22] shadow-2xl sm:h-48 sm:w-48"
              >
                <div className="absolute inset-3 rounded-full border border-[#FFF9F5]/10" />
                <div className="absolute inset-6 rounded-full border border-[#FFF9F5]/10" />
                <div className="absolute inset-9 rounded-full border border-[#FFF9F5]/10" />

                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E8C88F] bg-gradient-to-br from-[#F8C8DC] via-[#EFA8C8] to-[#DCC6F5] shadow-inner sm:h-20 sm:w-20">
                  <Disc3 className="h-7 w-7 text-[#30203F]" />
                </div>
              </motion.div>
            </div>

            {/* Player Controls */}
            <div className="flex w-full flex-1 flex-col">

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="mb-1 text-xs uppercase tracking-widest text-[#E8C88F]">
                    Now Playing · {currentIndex + 1} of {songs.length}
                  </p>

                  <h3 className="font-display text-2xl font-bold text-[#FFF9F5]">
                    {currentSong.songTitle}
                  </h3>

                  <p className="font-romantic text-lg italic text-[#F8C8DC]">
                    {currentSong.artist}
                  </p>
                </div>

                {/* Equalizer */}
                <div className="flex h-8 items-end gap-1 rounded-full border border-[#FFF9F5]/15 bg-[#30203F]/60 px-3 py-1.5">
                  {equalizerBars.map((height, idx) => (
                    <motion.span
                      key={idx}
                      className="w-1 rounded-full bg-gradient-to-t from-[#EFA8C8] to-[#E8C88F]"
                      animate={
                        isPlaying
                          ? {
                              height: [
                                `${Math.max(25, height * 40)}%`,
                                `${height * 100}%`,
                                `${Math.max(20, height * 50)}%`,
                              ],
                            }
                          : { height: '25%' }
                      }
                      transition={
                        isPlaying
                          ? {
                              duration: 0.45 + idx * 0.08,
                              repeat: Infinity,
                              repeatType: 'reverse',
                            }
                          : { duration: 0.25 }
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Progress */}
              <div className="mt-6">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  value={Math.min(currentTime, duration || 100)}
                  onChange={handleSeek}
                  aria-label="Seek audio progress"
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#FFF9F5]/20 accent-[#EFA8C8]"
                />

                <div className="mt-2 flex justify-between text-xs text-[#F8C8DC]/85">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Main Buttons */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">

                  <button
                    type="button"
                    onClick={() => playTrack(currentIndex - 1)}
                    aria-label="Previous song"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF9F5]/25 bg-[#FFF9F5]/10 text-[#FFF9F5] transition hover:bg-[#FFF9F5]/20"
                  >
                    <SkipBack className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause song' : 'Play song'}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#EFA8C8] to-[#E8C88F] text-[#30203F] shadow-lg transition hover:scale-105"
                  >
                    {isPlaying ? (
                      <Pause className="h-5 w-5 fill-[#30203F]" />
                    ) : (
                      <Play className="ml-0.5 h-5 w-5 fill-[#30203F]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => playTrack(currentIndex + 1)}
                    aria-label="Next song"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF9F5]/25 bg-[#FFF9F5]/10 text-[#FFF9F5] transition hover:bg-[#FFF9F5]/20"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute song' : 'Mute song'}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF9F5]/25 bg-[#FFF9F5]/10 text-[#FFF9F5] transition hover:bg-[#FFF9F5]/20"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="h-4 w-4 text-[#F8C8DC]" />
                    ) : (
                      <Volume2 className="h-4 w-4 text-[#E8C88F]" />
                    )}
                  </button>
                </div>

                {/* Volume */}
                <div className="flex items-center gap-2.5">
                  <span className="text-xs text-[#FFF9F5]/70">Volume</span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    aria-label="Volume slider"
                    className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-[#FFF9F5]/20 accent-[#E8C88F] sm:w-28"
                  />
                </div>
              </div>

              {/* Playlist */}
              <div className="mt-7 border-t border-[#FFF9F5]/15 pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C88F]">
                  <Music className="mr-2 inline h-3.5 w-3.5" />
                  Our Little Playlist
                </p>

                <div className="space-y-2">
                  {songs.map((song, index) => (
                    <button
                      key={song.id}
                      type="button"
                      onClick={() => playTrack(index)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition ${
                        currentIndex === index
                          ? 'border-[#E8C88F]/50 bg-[#EFA8C8]/15'
                          : 'border-transparent bg-[#30203F]/30 hover:border-[#FFF9F5]/20 hover:bg-[#FFF9F5]/10'
                      }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFA8C8]/20 text-[#F8C8DC]">
                        {currentIndex === index && isPlaying ? (
                          <Music className="h-4 w-4" />
                        ) : (
                          <Play className="h-3.5 w-3.5" />
                        )}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-[#FFF9F5]">
                          {song.songTitle}
                        </span>
                        <span className="block truncate text-xs text-[#F8C8DC]/75">
                          {song.artist}
                        </span>
                      </span>

                      <span className="text-xs text-[#E8C88F]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {audioMissing && (
                <p className="mt-4 rounded-xl border border-[#E8C88F]/30 bg-[#30203F]/60 px-3 py-2 text-xs text-[#F8C8DC]">
                  Unable to play this song. Check the filename, file format
                  and location in public/music/.
                </p>
              )}
            </div>
          </div>

          {birthdayConfig.music.note && (
            <p className="mt-7 text-center font-romantic text-sm italic text-[#F8C8DC]/80">
              {birthdayConfig.music.note}
            </p>
          )}
        </motion.div>
      </section>

      {/* Persistent Mini Player */}
      <div className="fixed bottom-4 right-4 z-40">
        <div className="flex items-center gap-2.5 rounded-full border border-[#E8C88F]/45 bg-[#30203F]/90 px-3.5 py-2 shadow-[0_10px_30px_rgba(12,5,20,0.65)] backdrop-blur-md">

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-[#EFA8C8] to-[#E8C88F] text-[#30203F] transition hover:scale-105"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-[#30203F]" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-[#30203F]" />
            )}
          </button>

          <div className="hidden max-w-36 pr-1 sm:block">
            <p className="truncate text-[11px] font-semibold leading-tight text-[#FFF9F5]">
              {currentSong.songTitle}
            </p>
            <p className="text-[10px] text-[#F8C8DC]">
              {isPlaying ? 'Playing...' : 'Paused'}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#FFF9F5]/80 transition hover:text-[#E8C88F]"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </>
  );
};
