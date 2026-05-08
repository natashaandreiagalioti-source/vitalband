import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../services/supabase";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUserProfile = async (authUser) => {
    if (!authUser?.id) return;

    try {
      const { data } = await supabase
        .from("usuarios")
        .select("*")
        .eq("id", authUser.id)
        .maybeSingle();

      if (!data) {
        await supabase.from("usuarios").insert([
          {
            id: authUser.id,
            email: authUser.email,
            nome: "Usuário",
            empresa: "",
            papel: "user",
          },
        ]);

        setUser({
          id: authUser.id,
          email: authUser.email,
          nome: "Usuário",
          empresa: "",
          role: "user",
        });

        return;
      }

      setUser({
        id: authUser.id,
        email: authUser.email,
        nome: data.nome || "Usuário",
        empresa: data.empresa || "",
        role: data.papel || "user",
      });

    } catch (err) {
      console.error(err);
      setUser(null);
    }
  };

  useEffect(() => {
    let mounted = true;

    // 🔥 PEGA SESSÃO UMA VEZ
    supabase.auth.getSession().then(({ data }) => {
      if (data?.session?.user && mounted) {
        loadUserProfile(data.session.user);
      }
      setLoading(false);
    });

    // 🔥 LISTENER (SEM DUPLICAR LOAD)
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return;

        if (session?.user) {
          loadUserProfile(session.user);
        } else {
          setUser(null);
        }

        setLoading(false);
      }
    );

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  // 🔥 LOGIN SEM FORÇAR LOAD (IMPORTANTE)
  const login = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    return { error };
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);