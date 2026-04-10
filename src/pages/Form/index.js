import { useState } from "react";
import "./form.css";
import { useNavigate } from "react-router-dom";

export default function Form() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Senha:", senha);
    localStorage.setItem("@usuario_logado", true);
    navigate("/admin", { replace: true });
  }

  function sair() {
    localStorage.removeItem("@usuario_logado");
    navigate("/", { replace: true });
  }

  return (
    <div>
      <h1>Formulário de Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Digite seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Digite sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <div>
          <button type="submit">Entrar</button>
        </div>
          <button className="sair" type="button" onClick={sair}>
            Sair
          </button>
      </form>
    </div>
  );
}
