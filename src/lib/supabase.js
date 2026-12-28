const url = import.meta.env.VITE_SUPABASE_URL?.trim().replace(/\/+$/, '');
const key = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

function validEndpoint(value) {
  if (!URL.canParse(value)) return false;
  const { protocol, hostname } = new URL(value);
  return !hostname.includes('your-project-ref') && (protocol === 'https:' ||
    (protocol === 'http:' && ['localhost', '127.0.0.1'].includes(hostname)));
}

export const isSupabaseConfigured = Boolean(validEndpoint(url) && key &&
  !key.startsWith('your-') && !key.startsWith('sb_secret_'));

let voterToken;

export function getVoterToken() {
  if (voterToken) return voterToken;
  try {
    const stored = localStorage.getItem('of_voter_token');
    if (stored && stored.length >= 10 && stored.length <= 128) {
      voterToken = stored;
      return voterToken;
    }
  } catch {
    // Keep a stable token in memory for browsers that block storage.
  }
  voterToken = crypto.randomUUID?.() ??
    Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
  try {
    localStorage.setItem('of_voter_token', voterToken);
  } catch {
    // In-memory token remains valid for this page.
  }
  return voterToken;
}

// Only public table inserts and aggregate reads are needed. No auth session.
async function request(path, body) {
  if (!isSupabaseConfigured) throw new Error('Supabase is not configured');
  const headers = { apikey: key };
  if (body) headers['Content-Type'] = 'application/json';
  if (key.startsWith('eyJ')) headers.Authorization = 'Bearer ' + key;
  const response = await fetch(url + '/rest/v1/' + path, {
    method: body ? 'POST' : 'GET',
    headers,
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(12000)
  });
  if (!response.ok) {
    const error = await response.json();
    throw Object.assign(new Error('Database request failed'), { code: error.code });
  }
  return response;
}

export async function submitWaitlistEmail(email, productId = null) {
  const address = email.trim().toLowerCase();
  if (address.length > 320 || !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(address)) {
    return { success: false, message: 'Please provide a valid email address.' };
  }

  const list = productId ? `the ${productId} notification list` : 'the launch list';
  try {
    await request('waitlist', { email: address, product_id: productId });
    return { success: true, message: `You’re on ${list}.` };
  } catch (error) {
    if (error.code === '23505') return { success: true, message: `You’re already on ${list}.` };
    return { success: false, message: 'Could not join the waitlist. Please try again.' };
  }
}

export async function recordVote(id, type) {
  try {
    await request('item_votes', { item_id: id, item_type: type, voter_token: getVoterToken() });
    return { success: true, message: `Vote recorded for ${id}.` };
  } catch (error) {
    if (error.code === '23505') return { duplicate: true, message: `You already voted for ${id}.` };
    return { success: false, message: 'Unable to record vote. Please try again.' };
  }
}

async function rows(path, body) {
  try {
    const response = await request(path, body);
    const data = await response.json();
    return Array.isArray(data) ? data : null;
  } catch {
    // A failed read is distinct from a valid empty result.
    return null;
  }
}

export async function fetchCounts(id) {
  const filter = id ? '&item_id=eq.' + encodeURIComponent(id) : '';
  const data = await rows('vote_counts?select=item_id,vote_count' + filter)
    ?? await rows('rpc/get_vote_counts', {});
  return data && Object.fromEntries(data.map(row => [row.item_id, Math.max(0, Number(row.vote_count) || 0)]));
}

export async function fetchVotedIds() {
  const data = await rows('rpc/get_my_voted_items', { p_voter_token: getVoterToken() });
  return data?.map(row => typeof row === 'string' ? row : row.item_id);
}
