(() => {
  const client = () => window.MYWAY_SUPABASE;
  const required = () => {
    if (!client()) throw new Error("Cloud sync is not configured yet.");
    return client();
  };

  async function getUser() {
    const { data, error } = await required().auth.getUser();
    if (error) throw error;
    return data.user || null;
  }

  async function signIn(email, password) {
    const { data, error } = await required().auth.signInWithPassword({ email, password });
    if (error) throw error;
    if (!data.user) throw new Error("Sign-in did not return a user.");
    return data.user;
  }

  async function signUp(email, password, name) {
    const { data, error } = await required().auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: window.location.origin + window.location.pathname
      }
    });
    if (error) throw error;
    return { user: data.user, session: data.session };
  }

  async function requestPasswordReset(email, redirectTo) {
    const { error } = await required().auth.resetPasswordForEmail(email, { redirectTo });
    if (error) throw error;
  }

  async function updatePassword(password) {
    const { data, error } = await required().auth.updateUser({ password });
    if (error) throw error;
    return data.user || null;
  }

  function onAuthStateChange(callback) {
    const { data, error } = required().auth.onAuthStateChange(callback);
    if (error) throw error;
    return data?.subscription || null;
  }

  async function signOut() {
    const { error } = await required().auth.signOut();
    if (error) throw error;
  }

  async function loadData(userId) {
    const { data, error } = await required()
      .from("user_data")
      .select("data, updated_at")
      .eq("user_id", userId)
      .maybeSingle();
    if (error) throw error;
    return data?.data ?? null;
  }

  async function saveData(userId, data) {
    const { error } = await required()
      .from("user_data")
      .upsert({
        user_id: userId,
        data,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });
    if (error) throw error;
  }

  window.MYWAY_CLOUD = {
    get isConfigured() { return Boolean(client()); },
    getUser,
    signIn,
    signUp,
    requestPasswordReset,
    updatePassword,
    onAuthStateChange,
    signOut,
    loadData,
    saveData
  };
})();
