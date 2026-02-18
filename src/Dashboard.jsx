import { useState, useEffect } from "react";
import "./style.css";

function Dashboard({ user, onLogout }) {
  const [mostrarModal, setMostrarModal] = useState(false);
  const [filmes, setFilmes] = useState([]);

  const [filtro, setFiltro] = useState("todos");
  const [ordem, setOrdem] = useState("az");
  const [modoVisualizacao, setModoVisualizacao] = useState("galeria");

  const [modoEdicao, setModoEdicao] = useState(false);
  const [filmeAtual, setFilmeAtual] = useState(null);

  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("");
  const [ano, setAno] = useState("");
  const [sinopse, setSinopse] = useState("");
  const [capa, setCapa] = useState("");
  const [assistido, setAssistido] = useState(false);

  // ✅ Modal de confirmação de exclusão
  const [mostrarModalApagar, setMostrarModalApagar] = useState(false);
  const [filmeParaApagar, setFilmeParaApagar] = useState(null);

  const abrirModal = () => setMostrarModal(true);
  const fecharModal = () => {
    setMostrarModal(false);
    setModoEdicao(false);
    setFilmeAtual(null);
  };

  // 🔥 Carregar filmes do localStorage
  useEffect(() => {
    const filmesGuardados =
      JSON.parse(localStorage.getItem(`filmes_${user}`)) || [];
    setFilmes(filmesGuardados);
  }, [user]);

  // 💾 Guardar / Editar filme
  const guardarFilme = () => {
    if (!titulo || !genero || !ano) return;

    if (modoEdicao) {
      const listaAtualizada = filmes.map((filme) =>
        filme.id === filmeAtual.id
          ? { ...filme, titulo, genero, ano, sinopse, capa, assistido }
          : filme
      );
      setFilmes(listaAtualizada);
      localStorage.setItem(`filmes_${user}`, JSON.stringify(listaAtualizada));
    } else {
      const novoFilme = {
        id: Date.now(),
        titulo,
        genero,
        ano,
        sinopse,
        capa,
        assistido,
      };
      const novaLista = [...filmes, novoFilme];
      setFilmes(novaLista);
      localStorage.setItem(`filmes_${user}`, JSON.stringify(novaLista));
    }

    setTitulo("");
    setGenero("");
    setAno("");
    setSinopse("");
    setCapa("");
    setAssistido(false);
    fecharModal();
  };

  // ✏ Editar filme
  const editarFilme = (filme) => {
    setModoEdicao(true);
    setFilmeAtual(filme);

    setTitulo(filme.titulo);
    setGenero(filme.genero);
    setAno(filme.ano);
    setSinopse(filme.sinopse);
    setCapa(filme.capa);
    setAssistido(filme.assistido);

    abrirModal();
  };

  // 🗑 Preparar para apagar
  const prepararApagarFilme = (filme) => {
    setFilmeParaApagar(filme);
    setMostrarModalApagar(true);
  };

  // 🗑 Confirmar apagar
  const confirmarApagarFilme = () => {
    if (!filmeParaApagar) return;
    const novaLista = filmes.filter((f) => f.id !== filmeParaApagar.id);
    setFilmes(novaLista);
    localStorage.setItem(`filmes_${user}`, JSON.stringify(novaLista));
    setMostrarModalApagar(false);
    setFilmeParaApagar(null);
  };

  // 🔎 Filtrar
  const filmesFiltrados = filmes.filter((filme) => {
    if (filtro === "assistidos") return filme.assistido;
    if (filtro === "naoAssistidos") return !filme.assistido;
    return true;
  });

  // 🔤 Ordenar
  const filmesOrdenados = [...filmesFiltrados].sort((a, b) =>
    ordem === "az" ? a.titulo.localeCompare(b.titulo) : b.titulo.localeCompare(a.titulo)
  );

  return (
    <>
      {/* 🔝 Barra */}
      <header className="top-bar d-flex align-items-center justify-content-between px-3 shadow">
        <h1 className="titulo m-0">🎬 Gestor de Filmes - Multi Utilizador</h1>
        <div className="d-flex align-items-center gap-3">
          <span className="text-white d-flex align-items-center gap-2">
            <i className="fas fa-user fa-2x"></i>
            <span className="small">{user}</span>
          </span>
          <button className="btn btn-light btn-sm" onClick={onLogout}>
            Sair
          </button>
        </div>
      </header>

      <main className="container mt-4">
        {/* Cabeçalho */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
          <h2 className="m-0">A Minha Lista de Filmes</h2>
          <button className="btn btn-primary" onClick={abrirModal}>
            ➕ Adicionar Filme
          </button>
        </div>

        {/* Filtros */}
        <div className="mb-3 d-flex flex-wrap gap-2 align-items-center">
          <button className="btn btn-outline-secondary btn-sm" onClick={() => setFiltro("todos")}>Todos</button>
          <button className="btn btn-outline-secondary btn-sm" onClick={() => setFiltro("assistidos")}>Assistidos</button>
          <button className="btn btn-outline-secondary btn-sm" onClick={() => setFiltro("naoAssistidos")}>Não assistidos</button>

          <select className="form-select form-select-sm w-auto" value={ordem} onChange={(e) => setOrdem(e.target.value)}>
            <option value="az">Ordenar A-Z</option>
            <option value="za">Ordenar Z-A</option>
          </select>

          <div className="btn-group ms-md-3">
            <button className={`btn btn-sm ${modoVisualizacao === "galeria" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setModoVisualizacao("galeria")}>🟦 Galeria</button>
            <button className={`btn btn-sm ${modoVisualizacao === "lista" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setModoVisualizacao("lista")}>📄 Lista</button>
          </div>
        </div>

        {/* 🎞 Render */}
        {filmesOrdenados.length === 0 ? (
          <div className="text-center text-muted mt-5">Nenhum filme encontrado.</div>
        ) : modoVisualizacao === "galeria" ? (
          <div className="row galeria-scrollable">
            {filmesOrdenados.map((filme) => (
              <div key={filme.id} className="col-md-4 mb-3">
                <div className="card h-100 shadow-sm card-hover-wrapper">
                  {filme.capa && (
                    <img src={filme.capa} className="card-img-top" alt={filme.titulo} style={{ height: "250px", objectFit: "cover" }} />
                  )}

                  <div className="hover-sinopse-scroll">{filme.sinopse || "Sem sinopse"}</div>

                  <div className="card-body">
                    <h5>{filme.titulo}</h5>
                    <p className="small">{filme.genero} • {filme.ano}</p>
                    {filme.assistido ? (
                      <span className="badge bg-success">Assistido</span>
                    ) : (
                      <span className="badge bg-warning text-dark">Não assistido</span>
                    )}

                    <div className="mt-3 d-flex justify-content-between">
                      <button className="btn btn-sm btn-outline-primary" onClick={() => editarFilme(filme)}>✏ Editar</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => prepararApagarFilme(filme)}>🗑 Apagar</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="list-group">
            {filmesOrdenados.map((filme) => (
              <div key={filme.id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <h6>{filme.titulo}</h6>
                  <small>{filme.genero} • {filme.ano}</small>
                </div>
                <div className="d-flex gap-2 align-items-center">
                  {filme.assistido ? (
                    <span className="badge bg-success">Assistido</span>
                  ) : (
                    <span className="badge bg-warning text-dark">Não assistido</span>
                  )}
                  <button className="btn btn-sm btn-outline-primary" onClick={() => editarFilme(filme)}>✏</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => prepararApagarFilme(filme)}>🗑</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 📊 ESTATÍSTICAS */}
        <div className="mt-4 p-3 bg-light rounded shadow-sm text-end">
          <strong>Total Geral:</strong> {filmes.length} |
          <strong> Assistidos:</strong> {filmes.filter(f => f.assistido).length} |
          <strong> Não assistidos:</strong> {filmes.filter(f => !f.assistido).length} |
          <strong> A mostrar:</strong> {filmesOrdenados.length}
        </div>
        
      </main>

      {/* 🎬 Modal Adicionar / Editar */}
      {mostrarModal && (
        <div className="modal show d-block">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{modoEdicao ? "Editar Filme" : "Adicionar Filme"}</h5>
                <button className="btn-close" onClick={fecharModal}></button>
              </div>

              <div className="modal-body">
                <input className="form-control mb-2" placeholder="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
                <input className="form-control mb-2" placeholder="Género" value={genero} onChange={(e) => setGenero(e.target.value)} />
                <input type="number" className="form-control mb-2" placeholder="Ano" value={ano} onChange={(e) => setAno(e.target.value)} />
                <textarea className="form-control mb-2" placeholder="Sinopse" value={sinopse} onChange={(e) => setSinopse(e.target.value)} />
                <input className="form-control mb-2" placeholder="URL da capa" value={capa} onChange={(e) => setCapa(e.target.value)} />
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" checked={assistido} onChange={(e) => setAssistido(e.target.checked)} />
                  <label className="form-check-label">Já assistido</label>
                </div>
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={fecharModal}>Cancelar</button>
                <button className="btn btn-primary" onClick={guardarFilme}>{modoEdicao ? "Atualizar" : "Guardar"}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 🛑 Modal Confirmação Apagar */}
      {mostrarModalApagar && (
        <div className="modal show d-block">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmar Exclusão</h5>
                <button className="btn-close" onClick={() => setMostrarModalApagar(false)}></button>
              </div>
              <div className="modal-body">
                Tem certeza que deseja apagar o filme "<strong>{filmeParaApagar?.titulo}</strong>"?
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setMostrarModalApagar(false)}>Não</button>
                <button className="btn btn-danger" onClick={confirmarApagarFilme}>Sim</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Dashboard;
