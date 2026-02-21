import { useQuery } from "@tanstack/react-query";
import { getPokemon } from "../api/pokemonApi";
import { PokemonImg } from "./PokemonImg";

export const Pokemons = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["pokemons"],
    queryFn: getPokemon,
  });

  if (isLoading) return <p>Загрузка</p>;
  if (isError) return <p>Ошибка: {error.message}</p>;

  return (
    <div className="pokemon-container">
      {data?.results?.map((item) => (
        <PokemonImg key={item.name} name={item.name} />
      ))}
    </div>
  );
};

export default Pokemons;