import { useCallback, useState } from "react"
import { MyTitle } from "./ui/MyTitle"
import {MySubtitule} from "./ui/MySubtitule";

//Si la funcion se encuentra por fuera de la funcion del componente
//No causa re renders


export const MemoHook = () => {

    const [title, setTitle] = useState('Hola');
    const [subtitle, setSubtitle] = useState('mundo');

//El useCALLbACK NOS sirve para memorizar funciones
    const handleMyAPICall = useCallback(() => {
        console.log('Llamar a mi API'); 
    }, [])
        
    return (
        <div className="bg-gradient flex flex-col gap-4">
            <h1 className="text-2xl font-thin text-white">Memo App</h1>

            <MyTitle title={title}/>
            <MySubtitule subtitle={subtitle}  callMyAPI={handleMyAPICall}/>
            
            <h1>Mi Titulo</h1>
            <h6>Mi Subtitulo</h6>

            <button 
                onClick={() => setTitle('Hello')}
                className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">
                Cambiar titulo
            </button>
            <button 
                onClick={() => setSubtitle('World')}
                className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">
                Cambiar subtitulo
            </button>
        </div>
    )
}


