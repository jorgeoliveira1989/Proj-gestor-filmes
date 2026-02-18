import { useState, useEffect } from "react";
import Dashboard from "./Dashboard";
import "./style.css";
import videoBg from "./VIDEO/filme.mp4";

function App() {
  const [user, setUser] = useState(null);
  const [mostrarRegisto, setMostrarRegisto] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [novoUser, setNovoUser] = useState("");
  const [novaPass, setNovaPass] = useState("");

  const [erro, setErro] = useState("");
  const [regMsg, setRegMsg] = useState("");

  // 🔥 Inicializar contas padrão
  useEffect(() => {
    const contas = JSON.parse(localStorage.getItem("contas"));

    if (!contas) {
      const contasPadrao = [
        { username: "admin", password: "12345" },
        { username: "teste", password: "12345" },
      ];
      localStorage.setItem("contas", JSON.stringify(contasPadrao));
    }
  }, []);

  // 🔐 LOGIN
  const handleLogin = (e) => {
    e.preventDefault();

    const contas = JSON.parse(localStorage.getItem("contas")) || [];

    const utilizadorValido = contas.find(
      (c) => c.username === username && c.password === password
    );

    if (utilizadorValido) {
      setUser(username);
      setErro("");
    } else {
      setErro("Utilizador ou palavra-passe incorretos.");
    }
  };

  // ➕ CRIAR CONTA
  const criarConta = () => {
    if (!novoUser || !novaPass) {
      setRegMsg("Preencha todos os campos.");
      return;
    }

    const contas = JSON.parse(localStorage.getItem("contas")) || [];

    const existe = contas.find((c) => c.username === novoUser);

    if (existe) {
      setRegMsg("Esse utilizador já existe.");
      return;
    }

    const novaContaObj = {
      username: novoUser,
      password: novaPass,
    };

    const novasContas = [...contas, novaContaObj];
    localStorage.setItem("contas", JSON.stringify(novasContas));

    setRegMsg("Conta criada com sucesso!");
    setNovoUser("");
    setNovaPass("");

    setTimeout(() => {
      setMostrarRegisto(false);
      setRegMsg("");
    }, 1500);
  };

  const logout = () => {
    setUser(null);
    setUsername("");
    setPassword("");
  };

  // 🔥 SE ESTIVER LOGADO → DASHBOARD
  if (user) {
    return <Dashboard user={user} onLogout={logout} />;
  }

  return (
    <>
      <div className="video-container">
        <div className="overlay"></div>
        <video autoPlay muted loop playsInline id="bgVideo">
          <source src={videoBg} type="video/mp4" />
        </video>
      </div>

      <header className="top-bar d-flex align-items-center justify-content-between px-4 shadow-sm">
        <h1 className="titulo m-0">
          🎬 Gestor de Filmes - Multi Utilizador
        </h1>
        <button
  className="btn btn-outline-light user-btn"
  onClick={() => setMostrarRegisto(true)}
>
  <span className="fa-stack fa-lg">
    <i className="fas fa-user fa-stack-1x"></i>
    <i className="fas fa-plus fa-stack-1x fa-inverse" style={{ fontSize: "0.6em", top: "-6px", right: "-6px", position: "absolute" }}></i>
  </span>
</button>
      </header>

      <main className="container d-flex justify-content-center align-items-center flex-grow-1">
        <div className="card login-card shadow-lg">
          <div className="card-body p-4">

            {!mostrarRegisto ? (
              <>
                <h3 className="text-center mb-4 fw-bold">Iniciar Sessão</h3>

                <form onSubmit={handleLogin}>
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Utilizador"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />

                  <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Palavra-passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  {erro && (
                    <p className="text-danger small text-center">{erro}</p>
                  )}

                  <button className="btn btn-primary w-100 py-2 fw-bold">
                    ENTRAR
                  </button>
                </form>
              </>
            ) : (
              <>
                <h3 className="text-center mb-4 fw-bold">Nova Conta</h3>

                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Nome de utilizador"
                  value={novoUser}
                  onChange={(e) => setNovoUser(e.target.value)}
                />

                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="Palavra-passe"
                  value={novaPass}
                  onChange={(e) => setNovaPass(e.target.value)}
                />

                {regMsg && (
                  <p className="text-center small">{regMsg}</p>
                )}

                <button
                  className="btn btn-success w-100 py-2 fw-bold"
                  onClick={criarConta}
                >
                  REGISTAR
                </button>

                <button
                  className="btn btn-link w-100 mt-3 text-decoration-none"
                  onClick={() => setMostrarRegisto(false)}
                >
                  ← Voltar ao login
                </button>
              </>
            )}

          </div>
        </div>
      </main>
    </>
  );
}

export default App;
