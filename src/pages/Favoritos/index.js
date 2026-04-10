import { useEffect, useState } from "react";
import "./favoritos.css";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Favoritos() {
  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    const minhaLista = localStorage.getItem("filmes");
    setFilmes(JSON.parse(minhaLista));
  }, []);

  // Ouvindo as atualizações do filme
  useEffect(() => {
    console.log(filmes);
  }, [filmes]);

  function excluirFilme(id) {
    let filmesMantidos = filmes.filter((item) => item.id !== id);

    setFilmes(filmesMantidos);

    localStorage.setItem('filmes', JSON.stringify(filmesMantidos));
    toast.success('Filme removido com sucesso!');
  }

  return (
    <div className="meus-filmes">
      <h1>Meus Filmes</h1>

      {filmes.length === 0 && <span>Você não possui nenhum filme salvo :/</span>}

      <ul>
        {filmes.map((filme) => {
          return (
            <li key={filme.id}>
              <span>{filme.title}</span>
              <div>
                <Link to={`/filme/${filme.id}`}>Ver Detalhes</Link>
                <button onClick={() => excluirFilme(filme.id)}>Excluir</button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Favoritos;
