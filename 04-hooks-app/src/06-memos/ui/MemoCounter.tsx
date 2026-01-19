import { useCounter } from "@/Hooks/useCounter"
import { useMemo } from "react";

const heavyStuff = (iterationNumber: number) => {

    console.time('Heavy_stuff_started');
    for (let index = 0; index <iterationNumber; index++) { 
        console.log('Ahi vamos....')    
    }
    console.timeEnd('Heavy_stuff_started');
    return `${iterationNumber} iteraciones realizadas`;
}   

export const MemoCounter = () => {

    const {counter, increment} = useCounter(5_000)
    const {counter:counter2, increment:increment2} = useCounter(10)

    const myHeavyValue = useMemo(() => heavyStuff(counter), [counter])

    return (
        <div className="bg-gradient flex flex-col gap-4">
        <h1 className="text-2xl font-bold"> Memo - UseMemo - {myHeavyValue}</h1>

        <hr/>
        <h4>
            Counter: {counter}
        </h4>
        <h4>
            Counter: {counter2}
        </h4>

        <button
            className="bg-blue-500 text-white px-4 rounded-md coursor-pointer py-2 "
            onClick={increment}
        >
            +1
        </button>

        <button
            className="bg-blue-500 text-white px-4 rounded-md coursor-pointer py-2 "
            onClick={increment2}
        >
            +1 - counter2
        </button>


        </div>
    )
}