export default function PlayIcon({ active, size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={active ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M5 3l14 9-14 9z'} />
    </svg>
  );
}
