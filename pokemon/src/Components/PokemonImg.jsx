import { useQuery } from "@tanstack/react-query";
import { getPokemonDetail } from "../api/pokemonApi";
import { Card, Image } from "antd";

export const PokemonImg = ({ name }) => {
  const { data, isLoading } = useQuery({
    queryKey: ["detail", name],
    queryFn: () => getPokemonDetail(name),
  });

  if (isLoading) return <p>Загрузка</p>;

  return (
    <Card className="pokemon-card" title={name} hoverable>
      <Image src={data?.sprites?.front_default} />
    </Card>
  );
};

export default PokemonImg;