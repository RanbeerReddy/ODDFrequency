export function Heart({ filled }) {
  return (
    <svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export default function VoteButton({ vote, name, className, children, showCount = true, compact = false }) {
  const { hasVoted, busy, voteCount, onVote } = vote;
  return (
    <button className={className + (hasVoted ? ' voted' : '')} onClick={onVote}
      disabled={busy || hasVoted} aria-busy={busy}
      title={hasVoted ? `Voted for ${name}` : `Vote for ${name}`}
      aria-label={`${hasVoted ? 'Voted for' : 'Vote for'} ${name}, ${voteCount} votes`}>
      <Heart filled={hasVoted} />
      {!compact && <span>{hasVoted ? 'VOTED' : busy ? '…' : children}</span>}
      {compact && busy && <span>…</span>}
      {showCount && <span>({voteCount})</span>}
    </button>
  );
}
