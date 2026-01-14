"use client";

import Card from '@/components/Card';
import { PokemonData } from '@/components/useFetchPokemon';

interface GridViewProps {
    pokemon: PokemonData[];
    loading: boolean;
    error: string | null;
}

export default function GridView({ pokemon, loading, error }: GridViewProps) {

    if (loading) {
        return (
            <div className="min-h-screen bg-black p-8 flex items-center justify-center">
                <p className="text-white text-xl">Loading Pokemon...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-black p-8 flex items-center justify-center">
                <p className="text-red-500 text-xl">Error: {error}</p>
            </div>
        );
    }

    return (
        <div className="p-8 ">
            <div className="grid grid-cols-1 md:grid-cols-2 md:max-w-[800px] lg:grid-cols-3 lg:max-w-[1224px] gap-6 justify-items-center mx-auto">
                {/*version control <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center"> */}
            {/* <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 p-6 max-w-7xl mx-auto"> */}
            

                {pokemon?.map((poke) => (
                    <Card 
                        key={poke.handle} 
                        name={poke.name} 
                        handle={poke.handle} 
                        url={poke.url} 
                    />
                ))}
            </div>
        </div>
    );

}