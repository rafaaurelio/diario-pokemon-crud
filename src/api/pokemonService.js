import axios from 'axios';

const JSON_SERVER_URL = 'http://localhost:3000/capturas';
const POKEAPI_URL = 'https://pokeapi.co/api/v2/pokemon';

const pokemonService = {

  // Busca na PokéAPI 
  getPokemonData: async (nome) => {
    try {
      const response = await axios.get(`${POKEAPI_URL}/${nome.toLowerCase()}`);
      return {
        imagemUrl: response.data.sprites.front_default, // Pegando a foto do pokemon
        tipo: response.data.types[0].type.name // Pegando o tipo principal do pokemon
      };
    } catch (error) {
      console.error("Pokémon não encontrado na PokéAPI");
      return null;
    }
  },

  // Buscar uma captura específica por ID para a Edição
  getCapturaById: async (id) => {
    const response = await axios.get(`${JSON_SERVER_URL}/${id}`);
    return response.data;
  },


  // Create
  createCaptura: async (dados) => {
    const response = await axios.post(JSON_SERVER_URL, dados);
    return response.data;
  },

  // Read
  getCapturas: async () => {
    const response = await axios.get(JSON_SERVER_URL);
    return response.data;
  },

  // Update
  updateCaptura: async (id, dados) => {
    const response = await axios.put(`${JSON_SERVER_URL}/${id}`, dados);
    return response.data;
  },

  // Delete
  deleteCaptura: async (id) => {
    await axios.delete(`${JSON_SERVER_URL}/${id}`);
  }
};

export default pokemonService;