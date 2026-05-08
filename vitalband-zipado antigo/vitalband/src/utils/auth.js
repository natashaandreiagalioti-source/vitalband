import { supabase } from "./supabase";

const USER_KEY = "user";

/* =========================
   SUPABASE AUTH
========================= */

export const login = async (email, senha) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: senha
  });

  if (error) return { data, error };

  // salva no localStorage
  setUser({
    id: data.user.id,
    email: data.user.email
  });

  return { data, error };
};

export const register = async (email, senha) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password: senha
  });

  return { data, error };
};

export const logoutUser = async () => {
  await supabase.auth.signOut();
  logout();
};

/* =========================
   LOCAL STORAGE (MANTIDO)
========================= */

export function setUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getUser() {
  const data = localStorage.getItem(USER_KEY);

  try {
    return data ? JSON.parse(data) : null;
  } catch (err) {
    console.error("Erro ao ler usuário:", err);
    return null;
  }
}

export function logout() {
  localStorage.removeItem(USER_KEY);
}

export function updateUser(partialData) {
  const current = getUser();

  if (!current) return;

  const updated = {
    ...current,
    ...partialData,
  };

  setUser(updated);
}