import { useEffect, useState } from "react";


const useTrafficLight = () => {

    const colors = {

        red: 'bg-red-500 animate-pulse',
        yellow: 'bg-yellow-500 animate pulse',
        green: 'bg-green-500 animate pulse'

    }

    //type TrafficLightColor = 'red' | 'yellow' | 'green';
    // De esta manera sincronizamos los colores con el tipo
    type TrafficLightColor = keyof typeof colors;

        const [light, setLight] = useState<TrafficLightColor>('red');
        const [countdown, setCountdown] = useState(5);
    
        useEffect(() => {
    
            if(countdown === 0) return;
    
            const intervalId = setInterval(() => {
    
                setCountdown( (prev) => prev - 1);
            }, 1000);
    
            //Para que no haya renders infinito lo que hacemos es limpiar la funcion
            return () => {
                clearInterval(intervalId);
            }
    
        }, [countdown]);
    
        useEffect(() => {
    
            if(countdown > 0) return;
            setCountdown(5);
    
            if(light === 'red'){
                setLight('green');
                return
            }
            if(light === 'yellow'){
                setLight('red');
                return
            }
            if(light === 'green'){
                setLight('yellow')
                return;
            }
    
    
        }, [countdown, light])
    


  
  
    return {
        countdown,
        colors,
        light,

        //Computed
        percentage: (countdown / 5) * 100,

        //Methods
        redLight: light === 'red' ? colors[light] : 'bg-gray-500',
        yellowLight: light === 'yellow' ? colors[light] : 'bg-gray-500',
        greenLight: light === 'green' ? colors[light] : 'bg-gray-500'
    }
}

export default useTrafficLight
