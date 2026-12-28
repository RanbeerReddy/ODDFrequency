export default function VisualizerBars({ isPlaying, barCount, accentColor = 'var(--accent-purple)' }) {
  return (
    <span className={'audio-visualizer-bars' + (isPlaying ? '' : ' is-paused')} aria-hidden="true">
      {Array.from({ length: barCount }, (_, index) => (
        <span key={index} className="vis-bar" style={{
          backgroundColor: accentColor,
          animationDelay: index * 0.08 + 's',
          animationDuration: 0.4 + (index % 5) * 0.15 + 's'
        }} />
      ))}
    </span>
  );
}
