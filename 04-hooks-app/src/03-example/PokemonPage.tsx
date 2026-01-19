import { useCounter } from "../Hooks/useCounter";
import { usePokemon } from "./usePokemon";

export const PokemonPage = () => {

    const {counter, increment, decrement} = useCounter();
    const {pokemon} = usePokemon({id: counter})


    return (
        <div className="bg-gradient flex flex-col items-center">
        <h1 className="text-2xl font-thin text-white">Pokémon</h1>
        <h3 className="text-xl font-bold text-white">{pokemon?.name}</h3>
        <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${counter}.png`}
        /> 

        <div className="flex gap-2">
            
            <button 
                onClick={decrement}
                className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">
            Anterior
            </button>
            
            <button 
                onClick={increment}
                className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">
            Siguiente
            </button>
        
        </div>
        </div>
    );
};