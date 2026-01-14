'use client';

import GridView from '@/components/GridView';
import Navbar from '@/components/Navbar';
import useFetchPokemon from '@/components/useFetchPokemon';

export default function Home() {
  const { pokemon, loading, error, refetch } = useFetchPokemon();

  return (
    <div className="min-h-screen bg-black min-w-[166px]">
      <Navbar onRefetch={refetch} />
      <GridView pokemon={pokemon} loading={loading} error={error} />
    </div>
  );
}
