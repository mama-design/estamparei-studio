/* Public catalog data only. Personalization stays in the browser and WhatsApp. */
(async () => {
  try {
    const response = await fetch('https://yewcxileuatbahznpbez.supabase.co/rest/v1/catalog_collections?select=data&order=name', {
      headers: { apikey: "sb_publishable_QNog5zREfKVsn_crbUzhoA_iAQ0alUC" },
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) return;
    const rows = await response.json();
    if (!Array.isArray(rows) || !rows.length) return;
    const loaded = rows.map(row => row.data).filter(c => c && typeof c.id === 'string' && typeof c.name === 'string' && typeof c.desc === 'string' && /^assets\//.test(c.image) && ['meninas','meninos','unissex'].includes(c.audience));
    if (loaded.length !== rows.length) return;
    collections.splice(0, collections.length, ...loaded.sort((a,b)=>a.name.localeCompare(b.name,'pt-BR',{sensitivity:'base'})));
    renderCollections();
    refreshArtPickers();
  } catch { /* Keep the bundled catalog available during outages. */ }
})();


