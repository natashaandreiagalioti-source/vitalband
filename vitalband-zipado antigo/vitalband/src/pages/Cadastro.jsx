import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { supabase } from "../services/supabase";

export default function Cadastro() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [password, setPassword] = useState("");
  const [confirmar, setConfirmar] = useState("");

  const handleRegister = async () => {
    if (!nome || !email || !password) {
      alert("Preencha os campos obrigatórios");
      return;
    }

    if (password !== confirmar) {
      alert("As senhas não coincidem");
      return;
    }

    // 🔥 CRIA USUÁRIO
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      // 🔥 TRATA EMAIL JÁ EXISTENTE
      if (error.message.includes("already")) {
        alert("Esse email já está cadastrado. Faça login.");
        navigate("/");
        return;
      }

      alert(error.message);
      return;
    }

    const user = data.user;

    // 🔥 INSERE NA TABELA (se tiver user)
    if (user) {
      const { error: insertError } = await supabase
        .from("usuarios")
        .insert([
          {
            id: user.id,
            nome,
            email,
            empresa,
            papel: "user",
          },
        ]);

      if (insertError) {
        console.error(insertError);
        alert("Conta criada, mas erro ao salvar dados");
      }

      alert("Conta criada com sucesso!");

      // 🔥 VAI DIRETO PRA HOME
      navigate("/home");
    } else {
      // 🔥 CASO TENHA CONFIRMAÇÃO DE EMAIL ATIVA
      alert("Conta criada! Verifique seu email para confirmar.");
      navigate("/");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left"></div>

      <div className="auth-right">
        <div className="auth-box">

          <img src="/logo.jpg" alt="Logo" className="logo" />

          <h2>Crie sua conta</h2>
          <p>Preencha os dados abaixo</p>

          <div className="input">
            <input
              type="text"
              placeholder="Nome completo"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

          <div className="input">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="grid-2">
            <div className="input">
              <input
                type="password"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="input">
              <input
                type="password"
                placeholder="Confirmar senha"
                value={confirmar}
                onChange={(e) => setConfirmar(e.target.value)}
              />
            </div>
          </div>

          <div className="input">
            <input
              type="text"
              placeholder="Empresa (opcional)"
              value={empresa}
              onChange={(e) => setEmpresa(e.target.value)}
            />
          </div>

          <button className="btn-main" onClick={handleRegister}>
            Criar conta
          </button>

          <div className="terms">
            <input type="checkbox" />
            <span>
              Aceito os Termos de Uso e a Política de Privacidade
            </span>
          </div>

          <p className="link" onClick={() => navigate("/")}>
            Já tenho conta
          </p>

        </div>
      </div>
    </div>
  );
}