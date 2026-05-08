import { supabase } from "./supabase";

// 🔐 CADASTRO
export async function register(nome, email, password, empresa) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    alert(error.message);
    return null;
  }

  const user = data.user;

  // salva na tabela usuarios
  await supabase.from("usuarios").insert([
    {
      id: user.id,
      nome,
      email,
      empresa,
    },
  ]);

  return user;
}

// 🔐 LOGIN COMPLETO
export async function login(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    alert("Email ou senha inválidos");
    return null;
  }

  const user = data.user;

  // 🔥 busca dados completos do usuário
  const { data: perfil } = await supabase
    .from("usuarios")
    .select("*")
    .eq("id", user.id)
    .single();

  // 🔥 junta auth + perfil
  const userCompleto = {
    id: user.id,
    email: user.email,
    nome: perfil?.nome || "",
    empresa: perfil?.empresa || "",
    foto: perfil?.foto || ""
  };

  // 🔥 salva sessão
  localStorage.setItem("user", JSON.stringify(userCompleto));
  localStorage.setItem("user_id", user.id);

  return userCompleto;
}

// 🔎 pegar usuário logado já pronto
export function getUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

// 🚪 logout
export function logout() {
  localStorage.removeItem("user");
  localStorage.removeItem("user_id");
}