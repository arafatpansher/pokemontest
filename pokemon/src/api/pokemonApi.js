import axios from "axios";

export const getPokemon = async () => {
  const res = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=20");
  return res.data;
};

export const getPokemonDetail = async (name) => {
  const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
  return res.data;
};