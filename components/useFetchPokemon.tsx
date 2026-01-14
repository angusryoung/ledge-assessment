"use client";

import { useState, useEffect } from 'react';

interface PokemonSprite {
    sprites: string;
}

interface Pokemon {
    pokemon_v2_pokemonsprites: PokemonSprite[];
}

interface PokemonSpecies {
    name: string;
    id: number;
    pokemon_v2_pokemons: Pokemon[];
}

interface GraphQLResponse {
    data: {
        gen1_species: PokemonSpecies[];
    };
}

export interface PokemonData {
    name: string;
    handle: string;
    url: string;
}

// Helper function to generate 12 random unique Pokemon IDs from Gen 1 (1-151)
const generateRandomPokemonIds = (count: number = 12): number[] => {
    //these pokemons do not appear very well visually on the cards
    const excludedIds = new Set([139, 115, 1, 149, 9, 79, 86, 105, 138, 89, 32, 45, 111, 3, 19, 98,75,140]);
    const ids = new Set<number>();
    while (ids.size < count) {
        const randomId = Math.floor(Math.random() * 151) + 1;
        if (!excludedIds.has(randomId)) {
            ids.add(randomId);
        }
    }
    return Array.from(ids);
};

export default function useFetchPokemon() {
    const [pokemon, setPokemon] = useState<PokemonData[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchPokemon = async () => {
        setLoading(true);
        setError(null);

        // Generate 12 random Pokemon IDs
        const randomIds = generateRandomPokemonIds(12);

            const query = `
                query GetRandomPokemon($ids: [Int!]!) {
                    gen1_species: pokemon_v2_pokemonspecies(
                        where: { id: { _in: $ids } }
                        order_by: { id: asc }
                    ) {
                        name
                        id
                        pokemon_v2_pokemons {
                            pokemon_v2_pokemonsprites {
                                sprites(path: "other.home.front_default")
                            }
                        }
                    }
                }
            `;

            try {
                const response = await fetch('https://beta.pokeapi.co/graphql/v1beta', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        query,
                        variables: { ids: randomIds }
                    }),
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result: GraphQLResponse = await response.json();

                // Transform the data
                const transformedData: PokemonData[] = result.data.gen1_species.map((species) => {
                    const spriteUrl = species.pokemon_v2_pokemons[0]?.pokemon_v2_pokemonsprites[0]?.sprites || '';
                    const first3Letters = species.name.slice(0, 3);

                    return {
                        name: species.name.charAt(0).toUpperCase() + species.name.slice(1),
                        handle: `@${species.name}${first3Letters}${species.id}`,
                        url: spriteUrl,
                    };
                });

                setPokemon(transformedData);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        };

    useEffect(() => {
        fetchPokemon();
    }, []);

    return { pokemon, loading, error, refetch: fetchPokemon };
}