import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { supabase } from "../services/supabase";

export default function Perfil() {
  const { user, setUser, logout } = useAuth();

  const [form, setForm] = useState({
    nome: "",
    email: "",
    empresa: "",
    foto: ""
  });

  const [preview, setPreview] = useState("");

  const [senha, setSenha] = useState({
    atual: "",
    nova: "",
    confirmar: ""
  });

  // 🔥 CARREGA USUÁRIO DO SUPABASE
  useEffect(() => {
    const carregarUser = async () => {
      const user_id = localStorage.getItem("user_id");

      if (!user_id) return;

      const { data, error } = await supabase
        .from("usuarios")
        .select("*")
        .eq("id", user_id)
        .single();

      if (data) {
        setForm(data);
        setPreview(data.foto || "");
        setUser(data);
      }

      if (error) {
        console.log(error);
      }
    };

    carregarUser();
  }, []);

  const handleFoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreview(url);
    setForm((prev) => ({ ...prev, foto: url }));
  };

  // 🔥 SALVAR NO SUPABASE (SEM OBRIGAR TODOS CAMPOS)
  const handleSalvar = async () => {
    const user_id = localStorage.getItem("user_id");

    const { error } = await supabase
      .from("usuarios")
      .update({
        nome: form.nome,
        email: form.email,
        empresa: form.empresa,
        foto: form.foto
      })
      .eq("id", user_id);

    if (error) {
      alert("Erro ao salvar");
      console.log(error);
    } else {
      alert("Dados atualizados com sucesso!");
    }
  };

  const handleSenha = () => {
    if (senha.nova !== senha.confirmar) {
      alert("As senhas não coincidem");
      return;
    }

    alert("Senha atualizada com sucesso!");
    setSenha({ atual: "", nova: "", confirmar: "" });
  };

  return (
    <div className="page">
      <Navbar />

      <div className="perfil-hero">
        <div className="perfil-hero-content">
          <h1>Meu Perfil 💙</h1>
          <p>Gerencie suas informações pessoais e conta</p>
        </div>
      </div>

      <div className="perfil-container">
        <div className="perfil-card">

          {/* ESQUERDA */}
          <div className="perfil-left">
            {preview ? (
              <img src={preview} className="avatar-big-img" alt="" />
            ) : (
              <div className="avatar-big">
                {form?.nome?.charAt(0)?.toUpperCase() || "U"}
              </div>
            )}

            <label className="btn-upload">
              Alterar foto
              <input type="file" onChange={handleFoto} hidden />
            </label>

            <h3>{form.nome || "Usuário"}</h3>
            <span>{form.email || "email@email.com"}</span>
          </div>

          {/* DIREITA */}
          <div className="perfil-right">

            <div className="input-group">
              <label>Nome</label>
              <input
                value={form.nome}
                onChange={(e) =>
                  setForm({ ...form, nome: e.target.value })
                }
              />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
            </div>

            <div className="input-group">
              <label>Empresa</label>
              <input
                value={form.empresa}
                onChange={(e) =>
                  setForm({ ...form, empresa: e.target.value })
                }
              />
            </div>

            <button className="btn-primary" onClick={handleSalvar}>
              Salvar Alterações
            </button>

            <div className="divider"></div>

            <h4>Alterar Senha</h4>

            <div className="senha-grid">
              <input
                type="password"
                placeholder="Atual"
                value={senha.atual}
                onChange={(e) =>
                  setSenha({ ...senha, atual: e.target.value })
                }
              />
              <input
                type="password"
                placeholder="Nova"
                value={senha.nova}
                onChange={(e) =>
                  setSenha({ ...senha, nova: e.target.value })
                }
              />
              <input
                type="password"
                placeholder="Confirmar"
                value={senha.confirmar}
                onChange={(e) =>
                  setSenha({ ...senha, confirmar: e.target.value })
                }
              />
            </div>

            <button className="btn-secondary" onClick={handleSenha}>
              Atualizar Senha
            </button>

            <button className="btn-logout" onClick={logout}>
              Sair da conta
            </button>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}