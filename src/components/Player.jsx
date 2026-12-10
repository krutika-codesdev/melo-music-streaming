import { useEffect, useRef, useState } from "react";
import "./Player.css";

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export default function Player({ currentSong, onNext, onPrevious }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [audioError, setAudioError] = useState("");

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    setAudioError("");
    audio.src = currentSong.audio;
    audio.load();
    setCurrentTime(0);
    setDuration(0);

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) => {
        console.warn("Playback blocked or audio file missing:", err);
        setIsPlaying(false);
      });
  }, [currentSong]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  const handleAudioError = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError("Audio unavailable");
  };

  const handlePlayPause = () => {
    const audio = audioRef.current;
    if (!audio || !currentSong || audioError) return;

    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
          setAudioError("Audio unavailable");
        });
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (e) => {
    const nextTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
    setCurrentTime(nextTime);
  };

  const handleVolumeChange = (e) => {
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <footer className="player-bar">
      <audio
        ref={audioRef}
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)}
        onLoadedMetadata={() => {
          setAudioError("");
          setDuration(audioRef.current?.duration || 0);
        }}
        onError={handleAudioError}
        onEnded={() => onNext?.()}
      />

      <div className="player-track">
        {currentSong ? (
          <>
            <img
              src={currentSong.cover}
              alt={currentSong.title}
              className="player-cover"
            />
            <div className="player-meta">
              <div className="player-title">{currentSong.title}</div>
              <div className="player-artist">
                {audioError || currentSong.artist}
              </div>
            </div>
          </>
        ) : (
          <div className="player-meta">
            <div className="player-title">No song selected</div>
            <div className="player-artist">Select a track to play</div>
          </div>
        )}
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button
            type="button"
            className="player-btn"
            onClick={() => onPrevious?.()}
            disabled={!currentSong}
            aria-label="Previous song"
          >
            ⏮
          </button>
          <button
            type="button"
            className="player-play-btn"
            onClick={handlePlayPause}
            disabled={!currentSong || Boolean(audioError)}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button
            type="button"
            className="player-btn"
            onClick={() => onNext?.()}
            disabled={!currentSong}
            aria-label="Next song"
          >
            ⏭
          </button>
        </div>

        <div className="player-progress">
          <span className="player-time">{formatTime(currentTime)}</span>
          <input
            type="range"
            className="player-seek"
            min={0}
            max={duration || 0}
            step="0.1"
            value={Math.min(currentTime, duration || 0)}
            onChange={handleSeek}
            disabled={!currentSong || !duration || Boolean(audioError)}
            aria-label="Seek progress"
          />
          <span className="player-time">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player-volume">
        <button
          type="button"
          className="player-btn"
          onClick={() => setIsMuted((prev) => !prev)}
          aria-label={isMuted || volume === 0 ? "Unmute" : "Mute"}
        >
          {isMuted || volume === 0 ? "🔇" : volume < 0.5 ? "🔉" : "🔊"}
        </button>
        <input
          type="range"
          className="player-vol-slider"
          min={0}
          max={1}
          step="0.01"
          value={isMuted ? 0 : volume}
          onChange={handleVolumeChange}
          aria-label="Volume"
        />
      </div>
    </footer>
  );
}