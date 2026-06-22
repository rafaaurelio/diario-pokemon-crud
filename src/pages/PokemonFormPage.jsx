import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import pokemonService from '../api/pokemonService';

export default function PokemonFormPage() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [nome, setNome] = useState('');
  const [nivel, setNivel] = useState('');
  const [local, setLocal] = useState('');
  const [imagemUrl, setImagemUrl] = useState('');
  const [tipo, setTipo] = useState('');

  useEffect(() => {
    if (id) {
      const carregarPokemon = async () => {
        const dados = await pokemonService.getCapturaById(id);
        if (dados) {
          setNome(dados.nome);
          setNivel(dados.nivel);
          setLocal(dados.local);
          setImagemUrl(dados.imagemUrl);
          setTipo(dados.tipo);
        }
      };
      carregarPokemon();
    }
  }, [id]);

  const handleBuscaFoto = async () => {
    if (nome) {
      const dadosPokeApi = await pokemonService.getPokemonData(nome);
      if (dadosPokeApi) {
        setImagemUrl(dadosPokeApi.imagemUrl);
        setTipo(dadosPokeApi.tipo);
      }
    }
  };

  const handleSalvar = async (e) => {
    e.preventDefault();
    const captura = { nome, nivel, local, imagemUrl, tipo };

    if (id) {
      await pokemonService.updateCaptura(id, captura);
    } else {
      await pokemonService.createCaptura(captura);
    }
    
    navigate('/');
  };

  return (
    <div>

      <main className="main-container">
        <div className="form-container">
          <h2>{id ? 'Editar Captura' : 'Nova Captura'}</h2>
          
          <form onSubmit={handleSalvar}>
            <div className="form-group">
              <label className="form-label">Nome do Pokémon</label>
              <input 
                className="form-input"
                value={nome} 
                onChange={(e) => setNome(e.target.value)} 
                onBlur={handleBuscaFoto} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Nível</label>
              <input 
                type="number" 
                className="form-input"
                value={nivel} 
                onChange={(e) => setNivel(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Local de Captura</label>
              <input 
                className="form-input"
                value={local} 
                onChange={(e) => setLocal(e.target.value)} 
                required 
              />
            </div>

            {imagemUrl && (
              <div className="preview-container">
                <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: 'var(--text)' }}>
                  Preview <strong style={{ color: '#39FF14', textTransform: 'uppercase' }}>({tipo})</strong>
                </p>
                <img src={imagemUrl} alt={nome} />
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Salvar</button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Cancelar</button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}