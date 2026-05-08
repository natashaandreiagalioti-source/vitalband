import { useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useAdmin } from "../../context/AdminContext";

export default function ProdutosAdmin() {
  const { produtos, addProduto, deleteProduto, updateProduto } = useAdmin();

  const [form, setForm] = useState({
    nome: "",
    desc: "",
    preco: "",
    categoria: "",
    img: "",
    features: ""
  });

  const [editando, setEditando] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔥 UPLOAD REAL (BASE64)
  const handleFile = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        img: reader.result
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.img) {
      alert("Selecione uma imagem!");
      return;
    }

    const produto = {
      ...form,
      preco: Number(form.preco),
      features: form.features.split(","),
      imagens: [form.img] // 🔥 compatível com página Produto
    };

    if (editando) {
      updateProduto(editando, produto);
      setEditando(null);
    } else {
      addProduto(produto);
    }

    setForm({
      nome: "",
      desc: "",
      preco: "",
      categoria: "",
      img: "",
      features: ""
    });
  };

  const handleEdit = (p) => {
    setForm({
      ...p,
      features: p.features?.join(",") || "",
      img: p.img || p.imagens?.[0]
    });

    setEditando(p.id);
  };

  return (
    <AdminLayout>
      <h1 className="admin-title">Produtos</h1>

      {/* FORM */}
      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          name="nome"
          placeholder="Nome"
          value={form.nome}
          onChange={handleChange}
          required
        />

        <input
          name="desc"
          placeholder="Descrição"
          value={form.desc}
          onChange={handleChange}
        />

        <input
          name="preco"
          type="number"
          placeholder="Preço"
          value={form.preco}
          onChange={handleChange}
          required
        />

        <input
          name="categoria"
          placeholder="Categoria"
          value={form.categoria}
          onChange={handleChange}
          required
        />

        {/* 🔥 UPLOAD CERTO */}
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
        />

        <input
          name="features"
          placeholder="Features (separadas por vírgula)"
          value={form.features}
          onChange={handleChange}
        />

        <button className="btn-primary">
          {editando ? "Atualizar Produto" : "+ Novo Produto"}
        </button>
      </form>

      {/* 🔥 GRID ESTILO LOJA */}
      <div className="admin-cards">
        {produtos.map((p) => (
          <div className="admin-card" key={p.id}>
            <img
              src={p.img || p.imagens?.[0]}
              alt={p.nome}
              style={{
                width: "100%",
                height: 160,
                objectFit: "cover",
                borderRadius: 10,
                marginBottom: 10
              }}
            />

            <h3>{p.nome}</h3>
            <p style={{ color: "#64748b" }}>{p.categoria}</p>
            <p><strong>R$ {p.preco}</strong></p>

            <div style={{ marginTop: 10 }}>
              <button onClick={() => handleEdit(p)}>Editar</button>

              <button
                className="danger"
                onClick={() => deleteProduto(p.id)}
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}