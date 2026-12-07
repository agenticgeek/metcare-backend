const axios = require('axios');

/**
 * Tells GoHighLevel when someone sets their password, through the inbound webhook of a GHL
 * workflow (GHL_WEBHOOK_URL). It runs after the response is sent, so the student never waits
 * for GHL, and a GHL failure never breaks activation.
 * The admin portal sends the same payload: keep Met_Academy_Admin_Portal/src/lib/ghl.ts in step.
 */

const TRAINING_LABELS = {
  week: 'WEEK',
  'full-body': 'Body Recovery™',
  'full-face': 'Face Recovery™',
  'scar-recovery': 'Scar Recovery',
  'lymphatic-preop': 'Drainage Lymphatique & Accompagnement pré-opératoire',
};

const TIMEOUT_MS = 8000;

async function send(supabase, event, userId, language) {
  const url = String(process.env.GHL_WEBHOOK_URL || '').trim();
  if (!url) return;

  const [{ data: user, error }, { data: access }] = await Promise.all([
    supabase.from('users').select('full_name, email').eq('id', userId).single(),
    supabase.from('user_access').select('access_type').eq('user_id', userId),
  ]);
  if (error || !user) {
    console.error('[ghl] user not found, nothing sent:', userId, error && error.message);
    return;
  }

  const words = String(user.full_name || '').trim().split(/\s+/);
  const codes = (access || []).map((row) => row.access_type);
  const body = {
    event,
    source: 'MET Academy',
    email: user.email,
    full_name: String(user.full_name || '').trim(),
    first_name: words[0] || '',
    last_name: words.slice(1).join(' '),
    trainings: codes.map((code) => TRAINING_LABELS[code] || code).join(', '),
    training_codes: codes.join(','),
    language: language || '',
    occurred_at: new Date().toISOString(),
  };

  // One retry for a network error or a GHL server error; a 4xx means the request itself is wrong.
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await axios.post(url, body, { timeout: TIMEOUT_MS, validateStatus: () => true });
      if (res.status < 300) return;
      if (res.status < 500) {
        console.error('[ghl] webhook refused', event, res.status, JSON.stringify(res.data).slice(0, 300));
        return;
      }
      console.error('[ghl] webhook error', event, res.status, `attempt ${attempt}`);
    } catch (err) {
      console.error('[ghl] webhook unreachable', event, `attempt ${attempt}`, err.message);
    }
  }
}

/** Sends the GHL update in the background; call it just before responding. */
function notifyGhl(supabase, event, userId, language) {
  if (!String(process.env.GHL_WEBHOOK_URL || '').trim()) return;
  setImmediate(() => {
    send(supabase, event, userId, language).catch((err) => console.error('[ghl]', err));
  });
}

module.exports = { notifyGhl };
