/** Must match the CHECK constraint on public.user_access (admin portal migration 003). */
const SPECIALISATIONS = ['full-body', 'full-face', 'scar-recovery', 'lymphatic-preop'];

/**
 * Specialisations a student may watch. WEEK unlocks all of them; no rows means no access.
 * @returns {Promise<string[]>}
 */
async function getAllowedSpecialisations(supabase, userId) {
  const { data, error } = await supabase
    .from('user_access')
    .select('access_type')
    .eq('user_id', userId);
  if (error) throw error;

  const granted = new Set((data || []).map((row) => row.access_type));
  if (granted.has('week')) return [...SPECIALISATIONS];
  return SPECIALISATIONS.filter((type) => granted.has(type));
}

module.exports = { SPECIALISATIONS, getAllowedSpecialisations };
