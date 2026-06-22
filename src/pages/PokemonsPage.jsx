import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import pokemonService from '../api/pokemonService';

export default function PokemonsPage() {
  const [pokemons, setPokemons] = useState([]);
  const navigate = useNavigate();

  const carregarCapturas = async () => {
    const dados = await pokemonService.getCapturas();
    setPokemons(dados);
  };

  useEffect(() => {
    carregarCapturas();
  }, []);

  const handleDeletar = async (id, nome) => {
    const confirmou = window.confirm(`Tem certeza que deseja libertar o ${nome}?`);
    if (confirmou) {
      await pokemonService.deleteCaptura(id);
      carregarCapturas();
    }
  };

  return (
    <div>
      <header className="header-pokedex">
        <h1>Diário de Capturas de Pokémon</h1>
      </header>

      <main className="main-container">
        <div className="header-actions">
          <h2>Meus Pokémons</h2>
          <button className="btn btn-primary" onClick={() => navigate('/pokemon/novo')}>
            + Registrar Captura
          </button>
        </div>

        <div>
          {pokemons.length === 0 ? (
            <p className="empty-message">Nenhum Pokémon capturado ainda.</p>
          ) : (
            pokemons.map((poke) => (
              <div key={poke.id} className="pokemon-card">
                
                <div className="pokemon-info">
                  <img className="pokemon-img" src={poke.imagemUrl} alt={poke.nome} />
                  <div className="pokemon-details">
                    <h3>{poke.nome}</h3>
                    <p>
                      Nível {poke.nivel} • <strong className="type-badge">{poke.tipo}</strong>
                    </p>
                    <p className="local">
                      📍 Capturado em: {poke.local}
                    </p>
                  </div>
                </div>

                <div className="pokemon-actions">
                  <button className="btn btn-secondary" onClick={() => navigate(`/pokemon/editar/${poke.id}`)}>
                    Editar
                  </button>
                  <button className="btn btn-danger" onClick={() => handleDeletar(poke.id, poke.nome)}>
                    Remover
                  </button>
                </div>
                
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}