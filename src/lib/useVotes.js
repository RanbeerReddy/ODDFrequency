import { useEffect, useRef, useState } from 'react';
import { PRODUCTS } from '../data/products.js';
import { DROP_CONCEPTS } from '../data/concepts.js';
import { readIds, saveIds } from './preview.js';
import { fetchCounts, fetchVotedIds, isSupabaseConfigured, recordVote } from './supabase.js';

const groups = {
  product: { items: PRODUCTS, key: 'of_voted_products' },
  concept: { items: DROP_CONCEPTS, key: 'of_voted_concepts' }
};
const itemTypes = new Map(Object.entries(groups).flatMap(([type, group]) =>
  group.items.map(item => [item.id, type])
));

function previewVotes() {
  const ids = Object.values(groups).flatMap(({ items, key }) => readIds(key, items));
  return { ids, counts: Object.fromEntries(ids.map(id => [id, 1])) };
}

export function useVotes(notify) {
  const [votes, setVotes] = useState(() => isSupabaseConfigured ? { ids: [], counts: {} } : previewVotes());
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [errors, setErrors] = useState({});
  const [pending, setPending] = useState([]);
  const inFlight = useRef(new Set());

  useEffect(() => {
    if (!isSupabaseConfigured) {
      function sync(event) {
        if (!event.key || Object.values(groups).some(group => group.key === event.key)) {
          setVotes(previewVotes());
        }
      }
      window.addEventListener('storage', sync);
      return () => window.removeEventListener('storage', sync);
    }

    let cancelled = false;
    Promise.all([fetchCounts(), fetchVotedIds()]).then(([counts, ids]) => {
      if (cancelled) return;
      if (!counts || !ids) notify('Some votes could not be loaded. Refresh to update totals.');
      const knownIds = [...new Set(ids || [])].filter(id => itemTypes.has(id));
      const totals = { ...counts };
      for (const id of knownIds) totals[id] = Math.max(1, totals[id] || 0);
      setVotes({ ids: knownIds, counts: totals });
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [notify]);

  async function vote(id) {
    const type = itemTypes.get(id);
    if (!type || loading || votes.ids.includes(id) || inFlight.current.has(id)) return;

    if (!isSupabaseConfigured) {
      const { items, key } = groups[type];
      const ids = [...new Set([...readIds(key, items), ...votes.ids.filter(item => itemTypes.get(item) === type), id])];
      const saved = saveIds(key, ids);
      setVotes(prev => ({
        ids: [...new Set([...prev.ids, ...ids])],
        counts: { ...prev.counts, ...Object.fromEntries(ids.map(item => [item, 1])) }
      }));
      notify(saved ? 'Preview vote saved in this browser.' : 'Storage unavailable. This vote lasts until you reload.');
      return;
    }

    setErrors(prev => ({ ...prev, [id]: null }));
    inFlight.current.add(id);
    setPending([...inFlight.current]);
    try {
      const result = await recordVote(id, type);
      if (result.success || result.duplicate) {
        // Different votes may finish out of order. Only update the affected item.
        setVotes(prev => ({
          ids: [...new Set([...prev.ids, id])],
          counts: { ...prev.counts, [id]: Math.max(1, (prev.counts[id] || 0) + (result.duplicate ? 0 : 1)) }
        }));
        fetchCounts(id).then(counts => {
          if (counts?.[id] > 0) {
            setVotes(prev => ({ ...prev, counts: { ...prev.counts, [id]: counts[id] } }));
          }
        });
      } else {
        setErrors(prev => ({ ...prev, [id]: result.message }));
      }
      notify(result.message);
    } finally {
      inFlight.current.delete(id);
      setPending([...inFlight.current]);
    }
  }

  function propsFor(id) {
    return {
      voteCount: votes.counts[id] || 0,
      voteError: errors[id],
      hasVoted: votes.ids.includes(id),
      busy: loading || pending.includes(id),
      onVote: () => vote(id)
    };
  }

  return { total: votes.ids.length, counts: votes.counts, propsFor };
}
