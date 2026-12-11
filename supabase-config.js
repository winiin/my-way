/*
 * MY WAY Supabase public client configuration.
 * The publishable key is designed for browser use; Row Level Security is mandatory.
 * NEVER put a secret/service_role key in this file or in frontend code.
 */
window.MYWAY_SUPABASE_CONFIG = {
  url: "https://gujfloqpffojcwrnrqrk.supabase.co",
  anonKey: "sb_publishable_HmHpGsiHR9wWaBMayx9nGA_K0aLOEjV"
};

(() => {
  const config = window.MYWAY_SUPABASE_CONFIG;
  const validUrl = typeof config.url === "string" && /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.url);
  const validKey = typeof config.anonKey === "string" && config.anonKey.length > 20 && !/YOUR_|PLACEHOLDER/i.test(config.anonKey);
  if (!validUrl || !validKey || !window.supabase?.createClient) {
    window.MYWAY_SUPABASE = null;
    return;
  }
  window.MYWAY_SUPABASE = window.supabase.createClient(config.url, config.anonKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
})();
