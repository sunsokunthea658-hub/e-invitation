export default function MusicButton({ t, playing, onToggle }) {
  return (
    <button
      type="button"
      className={`music-btn ${playing ? 'on' : ''}`}
      onClick={onToggle}
      aria-label={playing ? t.musicOff : t.musicOn}
      aria-pressed={playing}
    >
      <i className={`bi ${playing ? 'bi-volume-up-fill' : 'bi-volume-mute-fill'}`} />
    </button>
  );
}
