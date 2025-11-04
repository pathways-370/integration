import { useState, useRef, useEffect } from "react";

interface AudioPlayerProps {
  src?: string;
  title?: string;
}

export function AudioPlayer({
  src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  title = "Audio Walk",
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
  };

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="w-full">
      <audio ref={audioRef} src={src} />

      <div className="p-10 flex flex-wrap sm:flex-nowrap justify-center items-center gap-5">
        <button
          onClick={togglePlayPause}
          className="p-4 bg-primary-dark rounded-2xl flex-shrink-0 hover:bg-primary-dark/90 transition-colors"
        >
          {isPlaying ? (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path
                d="M9 4.5H15V31.5H9V4.5ZM21 4.5H27V31.5H21V4.5Z"
                fill="white"
              />
            </svg>
          ) : (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path
                d="M10.6762 14.51C8.8752 16.3292 5.72372 17.7295 3.51609 18.5516C2.82797 18.8078 2.82797 19.9483 3.51609 20.2046C5.72372 21.0267 8.8752 22.4269 10.6762 24.2462C12.4772 26.0654 13.8634 29.2487 14.6773 31.4787C14.931 32.1738 16.06 32.1738 16.3137 31.4787C17.1276 29.2487 18.5138 26.0654 20.3148 24.2462C22.1158 22.4269 25.2673 21.0267 27.4749 20.2046C28.163 19.9483 28.163 18.8078 27.4749 18.5516C25.2673 17.7295 22.1158 16.3292 20.3148 14.51C18.5138 12.6908 17.1276 9.50746 16.3137 7.27749C16.06 6.58241 14.931 6.58241 14.6773 7.27749C13.8634 9.50746 12.4772 12.6908 10.6762 14.51Z"
                fill="white"
              />
              <path
                d="M27.9739 5.20839C27.4686 5.71886 26.6023 6.11737 25.9591 6.36339C25.7305 6.45084 25.7305 6.83449 25.9591 6.92193C26.6023 7.16796 27.4686 7.56647 27.9739 8.07693C28.4793 8.58739 28.8738 9.4624 29.1173 10.1121C29.2039 10.3431 29.5837 10.3431 29.6703 10.1121C29.9139 9.4624 30.3084 8.58739 30.8137 8.07693C31.3191 7.56647 32.1853 7.16796 32.8285 6.92193C33.0572 6.83449 33.0572 6.45084 32.8285 6.36339C32.1853 6.11737 31.3191 5.71886 30.8137 5.2084C30.3084 4.69793 29.9139 3.82293 29.6703 3.1732C29.5837 2.94227 29.2039 2.94227 29.1173 3.1732C28.8738 3.82293 28.4793 4.69793 27.9739 5.20839Z"
                fill="white"
              />
            </svg>
          )}
        </button>

        <div className="w-full max-w-4xl bg-gray-100 rounded-2xl px-3.5 py-4 flex items-center gap-3 h-auto self-stretch">
          <svg
            className="w-5 h-5 flex-shrink-0"
            viewBox="0 0 22 22"
            fill="none"
          >
            <path
              d="M7.33325 4.58331V17.4166L17.4166 11L7.33325 4.58331Z"
              fill="#1A0089"
            />
          </svg>

          <span className="text-sm text-primary-dark font-medium whitespace-nowrap">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleProgressChange}
            className="flex-1 h-1 bg-white rounded-full appearance-none cursor-pointer accent-highlight-text"
          />

          <button
            onClick={() => setVolume(volume > 0 ? 0 : 1)}
            className="flex-shrink-0 hover:opacity-80 transition-opacity"
          >
            <svg className="w-5 h-5" viewBox="0 0 22 22" fill="none">
              <path
                d="M2.75 8.24998V13.75H6.41667L11 18.3333V3.66665L6.41667 8.24998H2.75ZM15.125 11C15.125 9.37748 14.19 7.98415 12.8333 7.30582V14.685C14.19 14.0158 15.125 12.6225 15.125 11ZM12.8333 2.96082V4.84915C15.4825 5.63748 17.4167 8.09415 17.4167 11C17.4167 13.9058 15.4825 16.3625 12.8333 17.1508V19.0392C16.5092 18.205 19.25 14.9233 19.25 11C19.25 7.07665 16.5092 3.79498 12.8333 2.96082Z"
                fill="#1A0089"
              />
            </svg>
          </button>

          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="w-12 h-1 bg-white rounded-full appearance-none cursor-pointer accent-highlight-text"
          />
        </div>
      </div>
    </div>
  );
}
